import 'package:flutter/material.dart';
import 'package:ai_tooth_protection_elf/l10n/app_localizations.dart';

class StageZeroPage extends StatelessWidget {
  const StageZeroPage({super.key});

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    return Scaffold(
      appBar: AppBar(title: Text(l10n.appTitle)),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.health_and_safety_outlined, size: 56),
              const SizedBox(height: 16),
              Text(l10n.stageZeroTitle, style: Theme.of(context).textTheme.headlineSmall),
              const SizedBox(height: 8),
              Text(l10n.stageZeroNote, textAlign: TextAlign.center),
              const SizedBox(height: 20),
              Text(l10n.demoLabel, style: Theme.of(context).textTheme.labelSmall),
            ],
          ),
        ),
      ),
    );
  }
}
