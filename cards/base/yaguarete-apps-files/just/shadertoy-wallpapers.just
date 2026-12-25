# YaguareteOS — install / update / remove Shadertoy Wallpapers (lobinuxsoft/shadertoy-wallpapers).
#
# Animated KDE Plasma wallpapers from Shadertoy shaders: a Tauri 2 app shipped as an AppImage
# that updates itself (signed), plus the Plasma wallpaper plugin, which the app installs and
# updates on its own. Every account also gets it once at login, from the user service
# yaguarete-shadertoy-wallpapers.service; these recipes are for doing it by hand.
#
# Override knobs:
#   YAGUARETE_APPS_DIR  where ShadertoyWallpapers.AppImage lives (default ~/Applications)

install-shadertoy-wallpapers:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/shadertoy-wallpapers-install
    yg_pause

# The app updates itself; this just puts the latest release in place right away.
update-shadertoy-wallpapers:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/shadertoy-wallpapers-install
    yg_pause

remove-shadertoy-wallpapers:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    yg_warn "About to remove the Shadertoy Wallpapers AppImage, its menu entry and icon."
    yg_warn "Saved shaders and the Plasma wallpaper plugin stay, so a wallpaper in use keeps working."
    yg_confirm "Continue?" || { yg_info "Aborted."; exit 0; }

    rm -f "$YG_APPS_DIR/ShadertoyWallpapers.AppImage"
    rm -f "$YG_DESKTOP_DIR/shadertoy-wallpapers.desktop"
    yg_remove_icon shadertoy-wallpapers
    yg_refresh_desktop_db
    # The login service installs it once per account and then never again; keep that record so
    # it does not come back on the next login.
    state="${XDG_STATE_HOME:-$HOME/.local/state}/yaguarete"
    mkdir -p "$state"
    echo removed > "$state/shadertoy-wallpapers-installed"
    yg_ok "Shadertoy Wallpapers removed. Install it again with: ujust install-shadertoy-wallpapers"
