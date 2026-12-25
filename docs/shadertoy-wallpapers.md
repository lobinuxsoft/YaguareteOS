# Shadertoy Wallpapers

[Shadertoy Wallpapers](https://github.com/lobinuxsoft/shadertoy-wallpapers) (GPL-3.0-or-later)
makes animated KDE Plasma wallpapers from Shadertoy shaders. It is a Tauri app plus a Plasma
wallpaper plugin, and the app installs and updates the plugin itself.

It updates independently of the image: each account gets the release's AppImage once, and from
then on the app's own updater (signed releases, `latest.json`) replaces that AppImage. The image
only brings what the app needs from the system.

## Pieces

| Piece | Where | What |
|---|---|---|
| System packages | `cards/base/yaguarete-apps.yml` | `qt6-qtshadertools` (`qsb`, which compiles the shaders), `qt6-qtmultimedia` (shaders with video), `minisign` (checks the download). |
| Installer | `yaguarete-apps-files/shadertoy-wallpapers-install` → `/usr/libexec/yaguarete/` | Downloads the latest release's AppImage to `~/Applications/ShadertoyWallpapers.AppImage`, checks its minisign signature against the app's updater key, and adds the menu entry and icon. |
| Login service | `yaguarete-apps-files/yaguarete-shadertoy-wallpapers.service` → `/usr/lib/systemd/user/`, enabled by a user preset | Runs the installer with `--auto` at each login until it has installed once for that account. |
| Recipes | `yaguarete-apps-files/just/shadertoy-wallpapers.just` | `ujust install-shadertoy-wallpapers`, `update-shadertoy-wallpapers`, `remove-shadertoy-wallpapers`. |

## How the first install behaves

- **Once per account:** it writes `~/.local/state/yaguarete/shadertoy-wallpapers-installed`, and
  the service no longer starts once that file exists. Removing the app with the recipe keeps the
  file, so the app does not come back at the next login.
- **Never over a newer copy:** if `~/Applications/ShadertoyWallpapers.AppImage` is already there
  (installed by hand, or already updated by the app), `--auto` leaves it and only records it.
- **Without network:** it exits with 75 and the service tries again every 15 minutes.
- **Bad release or signature:** nothing is installed, it exits with 2, and the service waits for
  the next login.
- **Menu entry:** `shadertoy-wallpapers.desktop`, the app id the window announces, so KDE shows
  the app's own icon in the title bar and taskbar.

The updater key in the installer is the public key from the app's
`app/src-tauri/tauri.conf.json` (`plugins.updater.pubkey`). If the app ever changes keys, update
it here too.
