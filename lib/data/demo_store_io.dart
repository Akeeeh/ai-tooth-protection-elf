import 'dart:io';
import 'package:path_provider/path_provider.dart';

/// Local mock fixtures only. This store is not a production health database.
class DemoStore {
  DemoStore([this.name = 'stage1b_demo_records']);
  final String name;
  Future<File> _file() async {
    final dir = await getApplicationSupportDirectory();
    await dir.create(recursive: true);
    return File('${dir.path}/$name.json');
  }

  Future<String?> read() async {
    final file = await _file();
    return await file.exists() ? file.readAsString() : null;
  }

  Future<void> write(String data) async =>
      (await _file()).writeAsString(data, flush: true);
}
