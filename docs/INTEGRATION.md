# Host integration contract

| Field | Value |
| --- | --- |
| Saver ID | `alloy-tide` |
| Repository | `jeremykenedy/alloy-tide` |
| Package | `com.jeremykenedy.alloytide` |
| Dream | `com.jeremykenedy.alloytide/.AlloyDreamService` |
| Settings | `com.jeremykenedy.alloytide/.SettingsActivity` |
| APK | `alloy-tide.apk` |
| Checksum | `alloy-tide.apk.sha256` |
| Preview | `res/drawable-nodpi/screensaver_preview.jpg` |
| Schema | `content://com.jeremykenedy.alloytide.settings/schema` |
| Values | `content://com.jeremykenedy.alloytide.settings/settings` |

Use [the 1.0.0 release](https://github.com/jeremykenedy/alloy-tide/releases/tag/v1.0.0) and verify the APK against its checksum. The signing certificate SHA256 is `3e5d94159d9a148e0266eb55ccff898b3f37e56e710ef50423283934e0c1ac4a`.

Query the provider for accepted values, then write one key at a time. Settings apply when the next preview or dream begins.

```sh
adb -s YOUR_TV_IP:5555 shell content query --uri content://com.jeremykenedy.alloytide.settings/schema
adb -s YOUR_TV_IP:5555 shell content update --uri content://com.jeremykenedy.alloytide.settings/settings --bind key:s:mode --bind value:s:neon
```

The provider exposes only visual preferences. Fire TV UI discovers the installed DreamService independently of its download catalog. For a new catalog pin, check the exact release size and digest, regenerate the preview from the reviewed scene, and verify selection, preview and Back on TV. The Toolkit registry uses the same ID, component and APK name.
