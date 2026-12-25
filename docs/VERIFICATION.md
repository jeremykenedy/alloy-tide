# Alloy Tide 1.0.0 verification

| Target | Result |
| --- | --- |
| Fire TV AFTDEC012E, API 30 | In place install, two previews, provider read and write, Back, and restoration of the original settings passed. |
| Google TV API 34 emulator | The remote opened Preview, returned to Settings and opened Credits. Idle started AlloyDreamService with isPreview=false. Select dismissed the dream. |

Both displays captured at 1920 by 1080. The renderer limits the long edge to 1600 pixels on these displays. Three short SurfaceFlinger presentation samples on Fire TV measured 29.88 fps for Metal and 30.12 fps for Neon. These sample rates do not establish sustained thermal performance.

The [gallery](CONFIGURATION.md) uses unmodified captures from the signed APK. The physical TV used the defaults for Metal and green light for Neon. The Settings, Credits and idle captures came from Google TV. The two packaged thumbnails use the same renderer and default settings, resized from a physical TV preview before packaging.

The host tests cover the settings resolver and indexed mesh at 100% line and branch coverage. The installer also passed its full line and branch checks. Native rendering, Android lifecycle and the provider are checked separately. The APK declares no permissions and includes the studio environment locally.

Volunteers with other TV models are welcome to report their model, OS, resolution and results for idle activation, long sessions and sleep or reboot persistence. Native 4K rendering has not been tested.
