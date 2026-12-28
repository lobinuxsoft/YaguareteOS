# YaguareteOS — install / update / remove CapyDeploy (lobinuxsoft/capydeploy), which sends games
# from a PC to a handheld over the local network.
#
#   Hub    the PC's side. Every account already gets it, on its latest release, from the user
#          service yaguarete-user-apps.service.
#   Agent  the handheld's side. Only on request, because while it runs it opens a port and announces
#          itself on the local network. Once installed, the same service keeps it up to date.
#
# Override knobs:
#   YAGUARETE_APPS_DIR  where a new install goes (default ~/Applications)

install-capydeploy-hub:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install capydeploy-hub
    yg_pause

update-capydeploy-hub:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install capydeploy-hub
    yg_pause

remove-capydeploy-hub:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps remove capydeploy-hub
    yg_pause

install-capydeploy-agent:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install capydeploy-agent
    yg_pause

update-capydeploy-agent:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps install capydeploy-agent
    yg_pause

remove-capydeploy-agent:
    #!/usr/bin/bash
    set -euo pipefail
    source /usr/libexec/yaguarete/app-helpers.sh
    /usr/libexec/yaguarete/yaguarete-user-apps remove capydeploy-agent
    yg_pause
