"""Temporary: the last steps of `ludos bootc create`, on the published image."""
import shutil, subprocess, sys, time
from pathlib import Path
from types import SimpleNamespace

import yaml
from ludos import bootc
from ludos.build import _postprocess_step
from ludos.logging import configure_logging

root = Path.cwd()
work = root / "cache" / "final"
podman = shutil.which("podman")
source, image = "ghcr.io/lobinuxsoft/yaguareteos:test", "images:final-steps"


def containerfile():
    card = yaml.safe_load((root / "cards/base/yaguarete-apps.yml").read_text())
    files = work / "files" / "base_yaguarete_apps"
    for name in card["files"]:
        target = files / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(root / "cards/base" / name, target)
    env = {"arch": "x86_64", "dist": "", "prefix": "", "releasever": "45", "version": "1"}
    step = _postprocess_step("base/yaguarete-apps", card["postprocess"], True, False, "", env)
    (work / "Containerfile").write_text(
        f"FROM {source}\n"
        # The published image went through the OSTree import already: put back
        # what that moves, so it looks like the one ludos has just built.
        "RUN set -eux; rm -rf /usr/lib/sysimage/rpm-ostree-base-db /usr/lib/sysimage/rpm"
        " /usr/lib/rpm/macros.d/macros.rpm-ostree; mv /usr/share/rpm /usr/lib/sysimage/rpm;"
        " cat /usr/lib/passwd >> /etc/passwd; cat /usr/lib/group >> /etc/group;"
        " rm /usr/lib/passwd /usr/lib/group; ls -ld /var/lib/selinux /etc/selinux/targeted/* || true;"
        " sort -u -t: -k1,1 -o /etc/group /etc/group; sort -u -t: -k1,1 -o /etc/passwd /etc/passwd;"
        " rpm -q bash\n"
        "RUN rm -rf /usr/share/fonts/firacode-nerd-fonts\n"
        "COPY week53.rpm zlast.rpm /\n"
        "RUN rpm -i --nosignature /week53.rpm && rpm -i --nosignature /zlast.rpm && rm /week53.rpm /zlast.rpm && rpm -q --changelog week53\n" + step
    )


def export():
    metadata = SimpleNamespace(
        manifest_labels=(("org.opencontainers.image.version", time.strftime("%Y%m%d")),),
        image="YaguareteOS", distro="f45-x86_64", root_dir=str(root),
    )
    result = SimpleNamespace(output_image=image, podman=podman)
    return bootc._export_bootc_images((root / "YaguareteOS.yml",), (metadata,), (result,))


configure_logging()
if sys.argv[1] == "containerfile":
    containerfile()
elif sys.argv[1] == "export":
    sys.exit(export())
else:  # The error of run 52384845411 must show up here, or this proves nothing.
    try:
        export()
    except IndexError as error:
        print(f"As expected without the fix: {error}")
        assert "index 53" in str(error)
    else:
        sys.exit("the week 53 error did not show up")
