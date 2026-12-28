# YaguareteOS — install / update / remove Ñandutí (lobinuxsoft/nanduti).
#
# Animated KDE Plasma wallpapers from Shadertoy shaders. The app installs and updates its own
# Plasma wallpaper plugin. Every account already gets it, on its latest release, from the user
# service yaguarete-user-apps.service; these recipes are for doing it by hand.
#
# It used to be called Shadertoy Wallpapers: the old recipe names still work, and a copy with the
# old file name is renamed.
#
# Override knobs:
#   YAGUARETE_APPS_DIR  where a new install goes (default ~/Applications)

alias install-shadertoy-wallpapers := install-nanduti
alias update-shadertoy-wallpapers := update-nanduti
alias remove-shadertoy-wallpapers := remove-nanduti

install-nanduti:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install nanduti
    yg_pause

update-nanduti:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install nanduti
    yg_pause

remove-nanduti:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps remove nanduti
    yg_pause
