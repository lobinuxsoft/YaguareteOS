#!/usr/bin/env bash
# Points org.yaguarete.Claude.yml at the newest claude-desktop in Anthropic's
# APT index and prints that version. Usage: bump_deb.sh [manifest]
set -euo pipefail

manifest=${1:-"$(dirname "$0")/org.yaguarete.Claude.yml"}
apt_base=https://downloads.claude.ai/claude-desktop/apt/stable

packages=$(curl -fsSL "${apt_base}/dists/stable/main/binary-amd64/Packages")
version=$(awk '/^Package: claude-desktop$/{p=1} /^$/{p=0} p && /^Version:/{print $2}' \
    <<< "$packages" | sort -V | tail -n1)
entry=$(awk -v RS= -v v="$version" \
    '$0 ~ /^Package: claude-desktop\n/ && index($0, "\nVersion: " v "\n") {print; exit}' \
    <<< "$packages")
file=$(awk '/^Filename:/{print $2}' <<< "$entry")
sha=$(awk '/^SHA256:/{print $2}' <<< "$entry")
size=$(awk '/^Size:/{print $2}' <<< "$entry")
if [ -z "$file" ] || [ -z "$sha" ] || [ -z "$size" ]; then
    echo "failed to read claude-desktop ${version} from the APT index" >&2
    exit 1
fi

sed -i -E \
    -e "s|^( +url: ).*/claude-desktop_[^/]*_amd64\.deb$|\1${apt_base}/${file}|" \
    -e "s|^( +sha256: ).*$|\1${sha}|" \
    -e "s|^( +size: ).*$|\1${size}|" \
    "$manifest"
echo "$version"
