#!/usr/bin/env bash
# Points org.yaguarete.ArtCraftLauncher.yml at the newest stable release of
# storytold/craft-launcher (its x86_64 Linux tarball) and prints its version.
# The sha256 is GitHub's asset digest, checked against the release's own
# SHA256SUMS.txt. GH_TOKEN, when set, authenticates the lookup: unauthenticated
# API calls from CI runners get a 403.
# Usage: bump_release.sh [manifest]
set -euo pipefail

manifest=${1:-"$(dirname "$0")/org.yaguarete.ArtCraftLauncher.yml"}
repo=storytold/craft-launcher

# Header through stdin, so the token never shows up in a command line.
release=$(printf '%s' "${GH_TOKEN:+Authorization: Bearer $GH_TOKEN}" | curl -fsSL -H @- \
    "https://api.github.com/repos/${repo}/releases/latest")
read -r tag name url digest < <(jq -er '.tag_name as $tag | .assets[]
    | select(.name | test("^artcraft-launcher-[0-9][0-9A-Za-z.+-]*-linux-x86_64\\.tar\\.gz$"))
    | "\($tag) \(.name) \(.browser_download_url) \(.digest)"' <<< "$release")
version=${tag#v}
if [[ ! $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || [ "$name" != "artcraft-launcher-${version}-linux-x86_64.tar.gz" ]; then
    echo "unexpected ArtCraft Launcher release: ${tag} (${name})" >&2
    exit 1
fi
if [ "$url" != "https://github.com/${repo}/releases/download/${tag}/${name}" ]; then
    echo "unexpected download URL for ArtCraft Launcher ${version}: ${url}" >&2
    exit 1
fi
if [[ ! ${digest:-} =~ ^sha256:[0-9a-f]{64}$ ]]; then
    echo "failed to read a sha256 digest for ArtCraft Launcher ${version}" >&2
    exit 1
fi
sha=${digest#sha256:}

sums=$(curl -fsSL "https://github.com/${repo}/releases/download/${tag}/SHA256SUMS.txt")
listed=$(awk -v n="$name" '$2 == n || $2 == "*" n {print $1; exit}' <<< "$sums")
if [ "$listed" != "$sha" ]; then
    echo "ArtCraft Launcher ${version}: GitHub's digest and SHA256SUMS.txt disagree" >&2
    exit 1
fi

sed -i -E \
    -e "s|^( +url: )https://github.com/${repo}/releases/download/.*$|\1${url}|" \
    -e "s|^( +sha256: ).*$|\1${sha}|" \
    "$manifest"
grep -qF "url: ${url}" "$manifest"
grep -qF "sha256: ${sha}" "$manifest"
echo "$version"
