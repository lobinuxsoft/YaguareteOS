# ArtCraft Launcher and AI agents

`org.yaguarete.ArtCraftLauncher` is the [ArtCraft Launcher](https://github.com/storytold/craft-launcher)
(MIT OR Apache-2.0) as a flatpak from the `yaguarete` remote. It installs,
updates and starts the Craft apps (PhotoCraft, PdfCraft and the rest as they
ship), each as a per-user flatpak on the host. Every Craft app is then usable
by AI agents with no limits, through one MCP server.

## Pieces

| Piece | Where | What |
|---|---|---|
| Launcher flatpak | `flatpaks/artcraft-launcher` | Repackages the release's Linux tarball. Upstream's permissions plus `--filesystem=host` and `--device=all`. Published by `publish-flatpaks.yml`, which checks every day for a new release. |
| Host side | `cards/base/artcraft-agents` | `yaguarete-artcraft-agents` (keeps the app list, permissions and client entries in step) and `yaguarete-artcraft-mcp` (the MCP gateway, run on the host). |

Its own app id, not upstream's `ai.storyteller.artcraft-launcher`: the
launcher only replaces itself when it runs under that id from a `.flatpak`
bundle, so under ours it updates only through `flatpak update` and never
installs a second copy beside it.

## How agents reach the apps

The launcher ships `craft-ai-mcp`, a gateway with four tools
(`craft_list_apps`, `craft_find_tools`, `craft_describe_tool`,
`craft_call_tool`) that starts each app's own MCP server (`<app>-cli mcp`)
when an agent needs it. Which apps it may start, and whether each app takes
agents at all, comes from `~/.config/ArtCraft/mcp/apps.json`: no file, no
agents.

From inside its sandbox the launcher leaves Flatpak apps out of that file
(the gateway runs on the host and needs host commands), so
`yaguarete-artcraft-agents` does it on the host instead, at login and whenever
a flatpak app is installed or removed (`yaguarete-artcraft-agents.path`), and
again each time the gateway starts:

1. Lists every installed `ai.storyteller.<app>` flatpak (and SolidCraft,
   `io.tangencylabs.solidcraft`) that has an `<app>-cli` in `apps.json`, started as
   `flatpak run --command=<app>-cli <id> mcp` with the list mounted read-only
   and the `AI-MCP` flag on. The options after `mcp` follow what the installed
   version's CLI takes ([below](#options-per-app)).
2. Gives each of those apps a per-user override:
   `--filesystem=host --device=all --share=network`, plus the same list and
   flag, so its open window takes agents too however it was started.
3. Registers `ArtCraft` -> `yaguarete-artcraft-mcp --stdio` in Claude Code
   (`~/.claude.json`, user scope) and, if `org.yaguarete.Claude` is installed,
   in Claude Desktop (through `flatpak-spawn --host`, with the session bus address
   that Claude Desktop leaves out of an MCP server's environment). An `ArtCraft` entry
   that it didn't write, or a file that isn't valid JSON, is left alone.

The launcher's own Settings › AI agents stays hidden (it needs the `AI-MCP`
flag): from the sandbox it would only offer apps that aren't flatpaks.

## Options per app

| CLI | Options | Result |
|---|---|---|
| Has `--when-closed` (PhotoCraft, VectorCraft, MaterialCraft, TextureCraft) | `--when-closed headless` | The open window, or a session without one. The apps' own default is to open the app, which a flatpak can't do from here. |
| Only automation roots (AniCraft 0.3.0, SoundCraft 0.21.0) | `--automation-read-root` and `--automation-write-root` | Always a session without a window. AniCraft doesn't start without them; without them SoundCraft can't open or save files. |
| SolidCraft | `--allow-path` | A session without a window, or the open one once *Preferences › Assistant › Agents through MCP › Let AI agents connect* is on. |

The folder is `ArtCraft/Agents/<App>` in the person's documents, the one the
apps with `--when-closed` already use; `sync` creates it. An app that gains
`--when-closed` in an update moves to the first row by itself.

## Turning it off

```sh
yaguarete-artcraft-agents off     # removes apps.json and both client entries
yaguarete-artcraft-agents on      # back on
yaguarete-artcraft-agents status
flatpak override --user --reset ai.storyteller.photocraft   # drops the wider permissions of one app
```

## Testing before an image update

The host side only reaches a machine with the next image. To try it on the
current one, from a checkout of this branch:

```sh
flatpak remote-add --user --if-not-exists flathub https://dl.flathub.org/repo/flathub.flatpakrepo
# flatpak-builder, or `flatpak run org.flatpak.Builder` from Flathub
flatpak-builder --user --install --install-deps-from=flathub --force-clean \
    /var/tmp/artcraft-build flatpaks/artcraft-launcher/org.yaguarete.ArtCraftLauncher.yml
install -Dm0755 cards/base/artcraft-agents-files/yaguarete-artcraft-agents ~/.local/bin/yaguarete-artcraft-agents
install -Dm0755 cards/base/artcraft-agents-files/yaguarete-artcraft-mcp ~/.local/bin/yaguarete-artcraft-mcp
sed -i "s|/usr/bin/yaguarete-artcraft-|$HOME/.local/bin/yaguarete-artcraft-|g" \
    ~/.local/bin/yaguarete-artcraft-agents ~/.local/bin/yaguarete-artcraft-mcp
yaguarete-artcraft-agents sync
```

Before the image with this lands, undo it, so the image's own copy can take
over the client entries:

```sh
yaguarete-artcraft-agents off && rm -f ~/.config/yaguarete/artcraft-agents.off
rm ~/.local/bin/yaguarete-artcraft-*
flatpak uninstall --user org.yaguarete.ArtCraftLauncher
```
