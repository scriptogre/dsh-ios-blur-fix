# iOS top blur fix

iOS 27 draws a system blur over the top edge of Home Screen web apps. The DSH shell starts at the top of the viewport, so the conversation title and its top controls sit under that blur. Changing the status-bar meta tag, `theme-color`, or `backdrop-filter` does not remove it.

This plugin adds the fixed, full-width surface that WebKit's top-edge sampler looks for. It registers an empty element in the Web UI's `shell.overlay` slot. The element uses the current `--dsw-alias-bg-base` color, so it follows live light and dark theme changes. Its background is clipped to empty text, so it paints nothing and cannot intercept taps.

## Install

1. Open **Plugins** in DSH.
2. Choose **Add plugin**.
3. Enter the absolute path to this directory, for example `/absolute/path/to/dsh-ios-blur-fix`.
4. Enable the plugin if it is not enabled.
5. Fully close and reopen the installed Home Screen app. You do not need to reinstall the app.

The plugin is disabled on iOS Safari tabs, the desktop app, Android Home Screen apps, and ordinary browser pages.

## Limit

This relies on WebKit's undocumented edge-sampling behavior, not an Apple API. An iOS update can change it. Disable the plugin to remove the surface.
