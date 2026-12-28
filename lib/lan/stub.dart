import 'package:flutter/material.dart';
import '../data/mock_repository.dart';

CareRepository get lanRepository => throw UnsupportedError('Android only');
Widget lanShell(String location, Widget child) => child;
Widget lanPage(String page) => throw UnsupportedError('Android only');
