import 'package:flutter/material.dart';

abstract final class AppTheme {
  static const mint = Color(0xFF66BDAE);

  static ThemeData get light => ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: mint,
          surface: const Color(0xFFF7FAF9),
        ),
        scaffoldBackgroundColor: const Color(0xFFF7FAF9),
      );
}
