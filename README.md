<p align="center">
  <a href="https://github.com/jeremykenedy/alloy-tide#gh-light-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="art/banner-mobile-still-light.43e49fa23c49.svg"><source media="(prefers-reduced-motion: reduce)" srcset="art/banner-still-light.ea3f5ab41309.svg"><source media="(max-width: 600px)" srcset="art/banner-mobile-light.75611288e2cf.svg"><img src="art/banner-light.14e27c519e69.svg#gh-light-mode-only" alt="Alloy Tide" width="800"></picture></a>
  <a href="https://github.com/jeremykenedy/alloy-tide#gh-dark-mode-only"><picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset="art/banner-mobile-still-dark.468077afa509.svg"><source media="(prefers-reduced-motion: reduce)" srcset="art/banner-still-dark.ce1d0a23095a.svg"><source media="(max-width: 600px)" srcset="art/banner-mobile-dark.2e5576f57a4a.svg"><img src="art/banner-dark.f754f26cbdbd.svg#gh-dark-mode-only" alt="Alloy Tide" width="800"></picture></a>
</p>

<p align="center">Animated beveled metal and neon tile fields for TV.</p>

<p align="center"><strong><a href="https://github.com/jeremykenedy/fire-tv-toolkit#desktop-app">Install with Fire TV Toolkit</a></strong><br>Download Toolkit for macOS, Windows or Linux, connect your TV and open <a href="https://github.com/jeremykenedy/fire-tv-toolkit/blob/main/docs/DESKTOP.md#install-all-screensavers">Screensavers</a>.</p>

<p align="center">
  <a href="https://github.com/jeremykenedy/alloy-tide/actions/workflows/ci.yml"><img src="https://github.com/jeremykenedy/alloy-tide/actions/workflows/ci.yml/badge.svg" alt="Build and coverage"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg" alt="Apache 2.0"></a>
</p>
<p align="center">
  <a href="https://github.com/jeremykenedy"><img src="https://img.shields.io/github/followers/jeremykenedy?label=Follow" alt="Follow on GitHub"></a>
  <a href="https://github.com/jeremykenedy/alloy-tide/stargazers"><img src="https://img.shields.io/github/stars/jeremykenedy/alloy-tide?label=Star" alt="Star on GitHub"></a>
  <a href="https://github.com/sponsors/jeremykenedy"><img src="https://img.shields.io/badge/Sponsor-GitHub-pink.svg" alt="Sponsor on GitHub"></a>
</p>

Show your support by starring this repository on GitHub.

[Download Alloy Tide 1.0.0](https://github.com/jeremykenedy/alloy-tide/releases/tag/v1.0.0) and open **Preview animation** on your TV. For a green luminous wall, choose **Scene > Neon** and **Light color > Green**.

<table><tr>
<td><img src="art/screenshots/metal-firetv.png" alt="Blue light reflected across raised silver tiles on Fire TV"></td>
<td><img src="art/screenshots/neon-firetv.png" alt="Green light moving between the dark metal tiles on Fire TV"></td>
</tr></table>

## Table of contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Fire TV Toolkit](#fire-tv-toolkit)
- [Documentation](#documentation)
- [License](#license)

## Features

| Feature | What it does | Guide |
| --- | --- | --- |
| Metal | Silver, copper, graphite or champagne tiles tilt as waves pass. | [Finishes](docs/CONFIGURATION.md) |
| Neon | Recessed bands cast colored light along the moving edges. | [Lighting](docs/CONFIGURATION.md) |
| Motion | Change wave speed, tile size, travel and depth or randomize individual choices. | [Controls](docs/CONFIGURATION.md) |

Alloy Tide works offline. The app requests no Android permissions and has no tracking or analytics.

## Requirements

Android 6.0 (API 23) or newer with OpenGL ES 2.0. The installer needs Python 3 and ADB with an authorized TV connection. See the [device checks](docs/VERIFICATION.md) for measured results.

## Installation

Download [the APK and checksum](https://github.com/jeremykenedy/alloy-tide/releases/tag/v1.0.0). From a checkout of this repository, the guided installer can also download and check the latest release.

```sh
python3 install.py --serial YOUR_TV_IP:5555
```

Open **Alloy Tide** and choose **Preview animation**. Press Back to return. Use your TV's screensaver picker to make Alloy Tide active. Installing it leaves the current screensaver and sleep timer in place.

Repeat the installer command to update without deleting preferences. Select another screensaver before uninstalling with `python3 install.py --serial YOUR_TV_IP:5555 --uninstall`. The installer does not change screensaver selection or TV timers. Uninstalling removes this app's preferences.

## Fire TV Toolkit

[Fire TV Toolkit](https://github.com/jeremykenedy/fire-tv-toolkit) provides guided ADB setup, screensaver installation, launcher choices, TV timers and supported settings protection:

```sh
git clone https://github.com/jeremykenedy/fire-tv-toolkit.git
cd fire-tv-toolkit
node setup.js
```

Use a Toolkit version that lists `alloy-tide`. The install command also updates an existing copy. Select a different screensaver before removal.

```sh
firetv-screensavers --install=alloy-tide --yes
firetv-set-screensaver --set=alloy-tide --yes
firetv-screensavers --uninstall=alloy-tide --yes --force
```

Fire TV UI discovers an installed protected DreamService and opens its app-owned settings. If your download catalog omits Alloy Tide, use the standalone installer above.

## Documentation

- [Settings and screenshots](docs/CONFIGURATION.md)
- [Build instructions](docs/BUILDING.md)
- [Device checks and limitations](docs/VERIFICATION.md)
- [Settings provider and integration](docs/INTEGRATION.md)
- [Release notes](docs/v1.0.0.md)

## License

Alloy Tide is licensed under the [Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for the CC0 studio lighting source.
