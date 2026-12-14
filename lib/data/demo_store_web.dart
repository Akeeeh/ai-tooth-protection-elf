// Browser storage is used only for demo fixtures, never real health data.
// ignore_for_file: avoid_web_libraries_in_flutter
import 'dart:html' as html;

class DemoStore {
  DemoStore([this.name = 'stage1b_demo_records']);
  final String name;
  Future<String?> read() async => html.window.localStorage[name];
  Future<void> write(String data) async {
    html.window.localStorage[name] = data;
  }
}
