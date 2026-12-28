# YaguareteOS

[![License: AGPL v3](https://img.shields.io/badge/license-AGPLv3-blue.svg)](LICENSE)

YaguareteOS is an immutable, bootc-based image for handhelds, desktops, laptops, and HTPCs. It is a rebrand and fork of [Anatase](https://github.com/anatase-org/anatase) — this repository replaces Anatase's identity, branding, and defaults with YaguareteOS's own, per the permission Anatase's own license grants for exactly this ("fork Anatase and replace the identity card with your type and marks"). The underlying build mechanism (`ludos`, `cards/`, `chunks.yml`) is used as-is.

- **Smaller, more stable, and universal**. One image covers handhelds, desktops, laptops, HTPCs, and Nvidia devices. Installs and updates fast, without functionality loss.
- **Compliance, Security, Provenance**. Packages are either sourced from Fedora or built in this repository, so fixes ship fast and no unaccounted changes sneak in.
- **Handheld-first**: HHD (Handheld Daemon) ships natively — controller, TDP, and RGB support out of the box, unlike Bazzite 44+ which dropped it for InputPlumber/OpenGamepadUI.
- **Argentine cultural identity** — Guaraní naming (Yaguareté), Spanish-first defaults, `es-AR` locale, native wallpapers. *Cultural*, not governmental.

**Website:** <https://lobinuxsoft.github.io/YaguareteOS/> · **Releases:** <https://github.com/lobinuxsoft/YaguareteOS/releases>

## Installation

### From the ISO

1. Download the latest ISO from the [website](https://lobinuxsoft.github.io/YaguareteOS/#variants), which also shows its SHA-256.
2. Check it with `sha256sum yaguareteos-*.iso`.
3. Write it to a USB drive with Fedora Media Writer or balenaEtcher. This erases the drive.
4. Boot from it on a UEFI x86_64 machine, with Secure Boot turned off (see [Secure Boot](#secure-boot)).

The ISO is not rebuilt for every release. After installing, open **Update System** to get the latest image.

### From another bootc system

```bash
sudo bootc switch ghcr.io/lobinuxsoft/yaguareteos:stable
```

Then reboot. The previous deployment stays on disk as a rollback target.

### Channels

| Tag | What it is |
|---|---|
| `:stable` | What installed systems follow. Each promotion gets a GitHub Release and a `:stable-<version>` tag |
| `:test` | Every image change merged to `master`, before it is promoted |

Images are signed with [our cosign key](cards/base/atomic/keys/yaguarete-cosign.pub), and installed systems reject updates that don't carry that signature. [docs/release-isos.md](docs/release-isos.md) covers how releases are made.

### Updating and rolling back

- **Update System** updates the image and the Flatpak apps, then asks before rebooting. In a terminal: `yaguarete-update`.
- **Roll Back System** returns to the previous image. In a terminal: `yaguarete-rollback`.

### Secure Boot

Keep it turned off unless you want to help test it: enrollment hasn't been confirmed on hardware yet ([#126](https://github.com/lobinuxsoft/YaguareteOS/issues/126)).

The kernel and GRUB are signed with YaguareteOS's own key, and that is the certificate to enroll. This needs an image newer than `stable-20261223-2`: older ones carry Anatase's signatures, so with Secure Boot on they won't boot, not even as a rollback.

```bash
sudo mokutil --import /usr/lib/ludos/efi/YAGUARETE-KEY-ENROLLME.der
```

It asks for a one-time password. Reboot, choose **Enroll MOK** in the blue screen, type that password, and only then turn Secure Boot on in the BIOS.

## What's included

| Area | Included |
|---|---|
| Games | Gamemode (gamescope + Steam), HHD, MangoHud. Steam is a Flatpak offered by the first-boot assistant |
| Desktop | KDE Plasma, Firefox, Dolphin, Discover with Flathub, KDE Connect, Ark, Filelight, Gwenview, KCalc, Kate, Okular |
| Development | VS Code, GCC, Python, Node.js, .NET 10 SDK, Git and Git LFS, Podman, kitty, zsh, fish, FiraCode Nerd Font |
| AI assistants | Claude (desktop app and Claude Code), Qwen Code (app and CLI), Antigravity (IDE and CLI), ArtCraft Launcher |
| Our own | [Ñandutí](https://github.com/lobinuxsoft/nanduti) (shader wallpapers), [Yryvu](https://github.com/lobinuxsoft/yryvu) (Git client), [Tatu](https://github.com/lobinuxsoft/tatu) (Steam backlog), [CapyDeploy](https://github.com/lobinuxsoft/capydeploy) Hub (games to your handheld), and the HHD plugins for video memory, Gamemode display and SSH |

The Flatpak apps are downloaded on the first boots with a network connection. More tools are one `ujust` recipe away; run `ujust --list` to see them all:

```bash
ujust yaguarete-setup-shell     # zsh + Powerlevel10k + kitty
ujust yaguarete-setup-local-ai  # llama.cpp server and a model, for VS Code
```

## Overview
> [!TIP]
> YaguareteOS uses three sessions. You can switch between them on the login screen, by opening the drop-down on the bottom left of the screen.
>
> To select a default one, in desktop mode **Settings** -> **Login Screen** -> **Automatically Log in ✔️ as user:** your user -> **with session:** your session
>
> **Do not tick "Login again immediately after logging off" or you will get stuck in Gamemode**

### Plasma Desktop
YaguareteOS uses KDE Plasma as its desktop. Its apps come preinstalled as Flatpaks, so they update apart from the system.

### Plasma Mobile
YaguareteOS also offers Plasma Mobile for tablet-like devices, such as handhelds and two-in-ones.

### Gamemode
A SteamOS-style gaming session, gamescope + Steam (Flatpak) direct, with HHD for controller/TDP/RGB and a patched `steamos-manager` (Valve's own) as backend. Intuitive to touch, lighter than a full desktop session, with proper lock/login screens.

### Access the Linux world with Spaces
Typing `arch`, `fedora`, `ubuntu`, or `kali` in a terminal switches to that distribution's packages, both terminal and desktop, with a permission system controlling what's shared with the host.

## Roadmap

Inherited from Anatase's own mechanism, evaluated selectively for YaguareteOS's own needs (see project notes, not tracked here yet):
 * Rebrand cards (identity, KDE theme, wallpapers, Plymouth) — **done**
 * Revive `hhd-vram` (the firmware's video memory setting) as a native HHD plugin — **done**, YaguareteOS already had this working before Bazzite dropped HHD
 * Ship a full C toolchain and the .NET SDK, for building games and GDExtensions on the system itself — **done** (`cards/base/devel`, `cards/base/dotnet`)
 * Pick which connected monitor Gamemode uses, from HHD's own UI — **done** (`hhd-output-select`), since neither Gamescope nor Steam's Big Picture expose that choice natively
 * Claude Desktop as an extra-data flatpak (`org.yaguarete.Claude`) that follows Anthropic's releases through `flatpak update`, with Claude Code running on the host so it sees the real shell, toolchains and keyring — **done** (`flatpaks/claude`)
 * ArtCraft Launcher as a flatpak (`org.yaguarete.ArtCraftLauncher`) that installs and updates the Craft apps, with every one of them reachable by AI agents (Claude Code, Claude Desktop) through one MCP server on the host — **done** (`flatpaks/artcraft-launcher`, `cards/base/artcraft-agents`, [docs](docs/artcraft.md))
 * Evaluate TDP write correctness on Strix Point APUs vs. our own validated clamping logic
 * ARM/aarch64 image — Anatase already has the base pieces (cross-compile, boot chain, Steam ARM bootstrap); adoption gated on having ARM hardware to validate boot
 * Everything else Anatase tracks upstream (SLSA3, TPM attestation) — adopt as it lands, no divergence unless needed

## Building

The image is built with `ludos`, vendored as a submodule:

```bash
ludos build YaguareteOS.yml
```

`build.yml` does the same in CI, signs the result and publishes it as `:test`. The website lives in [`web/`](web/README.md).

## Contributing

YaguareteOS is a personal project; same policy as upstream Anatase — issues/suggestions welcome, no external contributions accepted at this time.

## License

A copy of the files in this repository is provided to you under the terms of [GNU Affero General Public License v3.0 or later](LICENSE). Exceptions: `.patch` files carry the license of their respective project solely, and files with an SPDX license header carry that license solely.

**Credits**: this repository is a fork of [Anatase](https://github.com/anatase-org/anatase) by Antheas Kapenekakis, used and modified under the terms of the AGPLv3. The `ludos` build tool is also his, vendored here as a submodule under the same license. YaguareteOS's own marks, branding, and configuration are separate from Anatase's identity, per the license terms Anatase itself grants for forks that replace the identity card.
