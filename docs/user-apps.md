# Our own apps: Ñandutí, Yryvu, Tatu and CapyDeploy

[Ñandutí](https://github.com/lobinuxsoft/nanduti) (animated Plasma wallpapers from Shadertoy
shaders), [Yryvu](https://github.com/lobinuxsoft/yryvu) (Git client),
[Tatu](https://github.com/lobinuxsoft/tatu) (Steam backlog) and
[CapyDeploy](https://github.com/lobinuxsoft/capydeploy) Hub (sends games to a handheld) reach every
account as AppImages in its home, always on their latest GitHub release. The image holds no version of them: it brings the
service that installs them and what they need from the system.

## Pieces

| Piece | Where | What |
|---|---|---|
| Installer | `yaguarete-apps-files/yaguarete-user-apps` → `/usr/libexec/yaguarete/` | Installs, updates and removes the apps, and keeps them in the menu. |
| Login service | `yaguarete-apps-files/yaguarete-user-apps.service` → `/usr/lib/systemd/user/`, enabled by a user preset | Runs `yaguarete-user-apps auto` at every login. |
| Recipes | `yaguarete-apps-files/just/{nanduti,yryvu,tatu,capydeploy}.just` | `ujust install-<app>`, `update-<app>` and `remove-<app>`, where `<app>` is `nanduti`, `yryvu`, `tatu`, `capydeploy-hub` or `capydeploy-agent`. The old `*-shadertoy-wallpapers` names are aliases. |
| System packages | `cards/base/yaguarete-apps.yml` | `minisign` (checks the downloads); for Ñandutí, `qt6-qtshadertools` (`qsb`) and `qt6-qtmultimedia`. |

## What happens at login, for each app

- **The account doesn't have it:** the latest release goes to `~/Applications`, with its menu entry
  and icon. New and existing accounts alike.
- **It already has it:** that copy stays where it is (`~/AppImages`, `~/.local/bin`…), found by the
  menu entry that starts it, and is replaced in place when a newer release is out. No second copy
  is added. A menu entry that is there keeps the user's changes; one with the old name "Shadertoy
  Wallpapers" becomes Ñandutí.
- **A file changed after the latest release was uploaded** is left alone: it is that release, or a
  build of the user's own. So is a menu entry that starts something other than an AppImage.
- **The user removed it,** with the recipe or by deleting the file: it stays removed.
  `ujust install-<app>` brings it back.
- **No network yet:** it tries again after 15 seconds, then less and less often, up to every 15
  minutes.
- **A release whose files are not up yet:** the one before it is used until the next login.
- **A bad signature or checksum:** nothing is changed, and it waits for the next login.

The record of what each account got is in `~/.local/state/yaguarete/<app>-installed`.

## CapyDeploy Agent

It is the handheld's side: it receives the games the Hub sends. While it is open it listens on a
port, on every network interface, and announces itself on the local network, so no account gets it
by itself. `ujust install-capydeploy-agent` installs it, and from then on the service keeps it up to
date like the others. It does not start on its own.

## How downloads are checked

The same way each app's own updater does it, which goes on working while the app is open:

- **Ñandutí, Yryvu and Tatu** are signed. The installer has a copy of their three public keys, so if
  an app ever changes its key, change it there too. They come from `plugins.updater.pubkey` in
  `tauri.conf.json` (Ñandutí, Yryvu) and `crates/tatu-updater/minisign.pub` (Tatu).
- **CapyDeploy** is not signed: the file must match the SHA-256 GitHub publishes for it. That
  catches a damaged download, but not a release replaced by someone with access to the repository.

## Why not Flatpak

A Flatpak would replace the apps' own signed updater, and they work on the system itself: Git, SSH
and GPG (Yryvu), Steam and Proton (Tatu, CapyDeploy), `qsb` and the Plasma wallpaper plugin
(Ñandutí).

## Ñandutí's old name

It used to be called Shadertoy Wallpapers, and its AppImage was
`~/Applications/ShadertoyWallpapers.AppImage`. It is now `~/Applications/Nanduti.AppImage`: at
login, a copy with the old name is renamed, and the menu, autostart and desktop entries that start
it follow. If the app is open, that waits for a later login, because its updater writes to the file
it was started from. Copies the user keeps elsewhere, or under another name, are not touched.

Up to 0.6.0 its app id, and with it the menu entry, was `shadertoy-wallpapers`; later it is
`Nanduti`. An account that has `shadertoy-wallpapers.desktop` keeps it, whatever the version: the app
goes on using that id there, and what the user pinned to the panel depends on it. Without one, the
entry takes the id of the AppImage the account has. The signing key and the record here are the
same as before.

Releases after 0.6.0 have two AppImages, each signed under its own name:

- `Nanduti_<version>_amd64.AppImage`, the one this image takes;
- `shadertoy-wallpapers_<version>_amd64.AppImage`, another build with the old entry and icon inside,
  for the images up to the one built from f654b6f, which only know that name. This image takes it
  only from a release without the first.
