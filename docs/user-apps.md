# Our own apps: Ñandutí, Yryvu and Tatu

[Ñandutí](https://github.com/lobinuxsoft/nanduti) (animated Plasma wallpapers from Shadertoy
shaders), [Yryvu](https://github.com/lobinuxsoft/yryvu) (Git client) and
[Tatu](https://github.com/lobinuxsoft/tatu) (Steam backlog) reach every account as AppImages in its
home, always on their latest GitHub release. The image holds no version of them: it brings the
service that installs them and what they need from the system.

## Pieces

| Piece | Where | What |
|---|---|---|
| Installer | `yaguarete-apps-files/yaguarete-user-apps` → `/usr/libexec/yaguarete/` | Installs, updates and removes the three apps, and keeps them in the menu. |
| Login service | `yaguarete-apps-files/yaguarete-user-apps.service` → `/usr/lib/systemd/user/`, enabled by a user preset | Runs `yaguarete-user-apps auto` at every login. |
| Recipes | `yaguarete-apps-files/just/{nanduti,yryvu,tatu}.just` | `ujust install-<app>`, `update-<app>` and `remove-<app>`. The old `*-shadertoy-wallpapers` names are aliases. |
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
- **A bad signature:** nothing is changed, and it waits for the next login.

The record of what each account got is in `~/.local/state/yaguarete/<app>-installed`.

The apps keep their own updater, which offers a new release while they are open. Every download is
checked against the key that updater uses; the installer has a copy of the three public keys, so if
an app ever changes its key, change it there too. They come from `plugins.updater.pubkey` in
`tauri.conf.json` (Ñandutí, Yryvu) and `crates/tatu-updater/minisign.pub` (Tatu).

## Why not Flatpak

A Flatpak would replace the apps' own signed updater, and the three work on the system itself: Git,
SSH and GPG (Yryvu), Steam and Proton (Tatu), `qsb` and the Plasma wallpaper plugin (Ñandutí).

## Ñandutí's old name

It used to be called Shadertoy Wallpapers. Its releases, app id and signing key keep
`shadertoy-wallpapers`, and so do its AppImage, menu entry and record here: accounts that have it
keep that one copy.
