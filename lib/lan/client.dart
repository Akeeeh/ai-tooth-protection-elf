import 'dart:convert';
import 'dart:io';
import 'package:flutter/foundation.dart';
import '../data/models.dart';
import '../data/mock_repository.dart';

typedef Json = Map<String, dynamic>;

class LanClient implements CareRepository {
  static final instance = LanClient();
  String address = const String.fromEnvironment('ELF_HOST');
  String _token = '';
  final _pin = base64Decode(const String.fromEnvironment('ELF_CERT'));
  bool get paired => _token.isNotEmpty;
  void logout() {
    _token = '';
  }

  Future<Json> call(String path,
      {String method = 'GET', Json? body, Uint8List? image}) async {
    final ip = InternetAddress.tryParse(address);
    if (ip == null || ip.type != InternetAddressType.IPv4 || _pin.isEmpty)
      throw const FormatException();
    final client = HttpClient(context: SecurityContext(withTrustedRoots: false))
      ..connectionTimeout = const Duration(seconds: 6)
      ..findProxy = ((_) => 'DIRECT')
      ..badCertificateCallback = (cert, host, port) =>
          host == address &&
          port == 8743 &&
          cert.endValidity.isAfter(DateTime.now()) &&
          listEquals(cert.der, _pin);
    try {
      final req =
          await client.openUrl(method, Uri.parse('https://$address:8743$path'));
      req.followRedirects = false;
      if (paired) req.headers.set('Authorization', 'Bearer $_token');
      if (body != null || image != null || method == 'POST') {
        final bytes = image ?? utf8.encode(jsonEncode(body ?? {}));
        req.headers.contentType =
            image == null ? ContentType.json : ContentType('image', 'jpeg');
        req.contentLength = bytes.length;
        req.add(bytes);
      }
      final res = await req.close().timeout(Duration(
          seconds: path.endsWith("/chat")
              ? 135
              : image != null
                  ? 50
                  : 10));
      final text = await res
          .transform(utf8.decoder)
          .join()
          .timeout(const Duration(seconds: 25));
      if (res.statusCode != 200) throw HttpException('HTTP ${res.statusCode}');
      return jsonDecode(text) as Json;
    } finally {
      client.close(force: true);
    }
  }

  Future<List<FamilyMember>> pair(String host, String code) async {
    logout();
    address = host.trim();
    _token = (await call('/pair',
        method: 'POST', body: {'code': code.trim()}))['token'] as String;
    return profiles((await call('/family'))['profiles']);
  }

  List<FamilyMember> profiles(Json data) => [
        for (final m in familyMembers)
          FamilyMember(
              m.id,
              data[m.id]['name'],
              m.role,
              data[m.id]['age'],
              data[m.id]['age'] < 12 ? Dentition.primary : Dentition.permanent,
              0,
              List.filled(7, null))
      ];
  @override
  Future<List<DetectionRecord>> load() async {
    final rows = (await call('/family'))['records'] as List;
    return rows
        .map((r) => DetectionRecord.fromJson(r))
        .where((r) => !r.isDemo)
        .toList();
  }

  @override
  Future<void> save(DetectionRecord record) =>
      throw UnsupportedError('Use server inference');
}
