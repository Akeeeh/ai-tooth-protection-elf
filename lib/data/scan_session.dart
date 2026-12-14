import 'dart:math';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'models.dart';
import 'mock_repository.dart';

class DemoScanSession {
  DemoScanSession(this.member, this.mode);
  final FamilyMember member;
  final String mode;
  DetectionRecord create(DateTime now) {
    const pattern = <double?>[null, 0, 8, 18, 36, 0, 12, 24];
    final ids = member.modelDentition.inventory;
    return DetectionRecord(
        id: 'demo-${now.microsecondsSinceEpoch.toRadixString(16)}-${Random.secure().nextInt(1 << 32).toRadixString(16)}',
        memberId: member.id,
        time: now,
        dentition: member.modelDentition,
        deviceId: 'v6-demo',
        mode: mode,
        teeth: {
          for (final e in ids.asMap().entries)
            e.value: pattern[e.key % pattern.length]
        });
  }
}

// Transient only: a draft is not a saved detection record.
final scanDraftProvider = StateProvider<DetectionRecord?>((ref) {
  ref.watch(memberIdProvider);
  return null;
});
