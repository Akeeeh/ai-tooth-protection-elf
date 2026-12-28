import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter/material.dart';
import '../ui/page_transition.dart';

import '../features/auth/auth_pages.dart';
import '../features/home/home_page.dart';
import '../features/health/health_page.dart';
import '../features/archive/archive_pages.dart';
import '../features/settings/settings_pages.dart';
import '../features/flows/flow_pages.dart';
import '../features/assistant/assistant_page.dart';
import '../ui/app_shell.dart';

import '../data/models.dart';
import '../lan/stub.dart' if (dart.library.io) '../lan/pages.dart';

final appRouterProvider = Provider<GoRouter>((ref) {
  var lastSection = 0;
  int section(String path) => path == '/home'
      ? 0
      : path == '/health'
          ? 1
          : (path == '/archive' ||
                  path == '/trends' ||
                  path == '/report' ||
                  path.startsWith('/record/'))
              ? 2
              : 3;
  Page<void> slide(GoRouterState state, Widget child) {
    final next = section(state.uri.path), backwards = next < lastSection;
    lastSection = next;
    return CareSlidePage(
        key: state.pageKey, backwards: backwards, child: child);
  }

  final router = GoRouter(
    initialLocation: lanMode ? '/pair' : '/welcome',
    routes: [
      if (lanMode) GoRoute(path: '/pair', builder: (c, s) => lanPage('pair')),
      GoRoute(path: '/', redirect: (context, state) => '/welcome'),
      GoRoute(
          path: '/welcome',
          pageBuilder: (context, state) => slide(state, const AuthPage())),
      GoRoute(
          path: '/login',
          pageBuilder: (context, state) =>
              slide(state, const AuthPage(login: true))),
      ShellRoute(
          pageBuilder: (context, state, child) => CareSlidePage(
              key: state.pageKey,
              child: lanMode
                  ? lanShell(state.uri.path, child)
                  : AppShell(location: state.uri.path, child: child)),
          routes: [
            if (lanMode)
              for (final id in [
                'settings',
                'editProfile',
                'calendar',
                'coverage',
                'welcomeLan',
                'loginLan'
              ])
                GoRoute(
                    path: '/$id',
                    pageBuilder: (context, state) =>
                        slide(state, CarePage(child: lanPage(id)))),
            GoRoute(
                path: '/home',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('home'))
                        : const CarePage(child: HomePage()))),
            GoRoute(
                path: '/health',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('health'))
                        : const CarePage(child: HealthPage()))),
            GoRoute(
                path: '/archive',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('archive'))
                        : const CarePage(child: ArchivePage()))),
            GoRoute(
                path: '/record/:id',
                pageBuilder: (context, state) => slide(
                    state,
                    CarePage(
                        child: lanMode
                            ? lanPage("record/${state.pathParameters['id']}")
                            : HealthPage(
                                recordId: state.pathParameters['id'])))),
            GoRoute(
                path: '/trends',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('trends'))
                        : const CarePage(child: ArchivePage(trends: true)))),
            GoRoute(
                path: '/devices',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('devices'))
                        : const CarePage(child: DevicesPage()))),
            GoRoute(
                path: '/device',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('device'))
                        : const CarePage(child: DevicesPage(detail: true)))),
            GoRoute(
                path: '/profile',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('profile'))
                        : const CarePage(child: ProfilePage()))),
            GoRoute(
                path: '/family',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('family'))
                        : const CarePage(child: FamilyPage()))),
            GoRoute(
                path: '/language',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('language'))
                        : const CarePage(child: LanguagePage()))),
            GoRoute(
                path: '/brushing',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('brush'))
                        : const CarePage(child: BrushingPage()))),
            GoRoute(
                path: '/scan',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('scan'))
                        : const CarePage(child: ScanPage()))),
            GoRoute(
                path: '/result',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('result'))
                        : const CarePage(child: ResultPage()))),
            GoRoute(
                path: '/assistant',
                pageBuilder: (context, state) => slide(
                    state,
                    lanMode
                        ? CarePage(child: lanPage('assistant'))
                        : const CarePage(child: AssistantPage()))),
            GoRoute(
                path: '/report',
                pageBuilder: (context, state) => slide(
                    state,
                    CarePage(
                        child: ReportPage(
                            initialRange:
                                lanMode && [7, 30, 90].contains(state.extra)
                                    ? state.extra as int
                                    : 30)))),
          ]),
    ],
  );
  ref.onDispose(router.dispose);
  return router;
});
