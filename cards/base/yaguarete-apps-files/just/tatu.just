# YaguareteOS — install / update / remove Tatu (Steam backlog tracker, lobinuxsoft/tatu).
#
# Every account already gets it, on its latest release, from the user service
# yaguarete-user-apps.service; these recipes are for doing it by hand. The Win32 cheats bridge is a
# separate Steam compatibility tool: see Tatu's README.
#
# Override knobs:
#   YAGUARETE_APPS_DIR  where a new install goes (default ~/Applications)

install-tatu:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install tatu
    yg_pause

update-tatu:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install tatu
    yg_pause

remove-tatu:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps remove tatu
    yg_pause
