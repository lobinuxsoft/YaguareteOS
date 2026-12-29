#!/usr/bin/env bash
#
# Bumps the firefox-mcp card's pins (npm tarball, geckodriver, uBlock Origin)
# to their latest releases. Every download is checked against its publisher's
# hash (npm integrity, GitHub asset digest, AMO file hash) before its sha256 is
# committed, so the card keeps reviewed, committed pins.
#
# Renovate cannot rewrite these sha256 lines without self-hosted
# postUpgradeTasks, hence this script; bump-pins.yml runs it and opens the PR.
#
# Usage: scripts/bump_firefox_mcp.sh   (prints a summary; exit 0 either way)
# Requires: curl, jq, sha256sum, npm.

set -euo pipefail
cd "$(dirname "$0")/.."

card=cards/base/firefox-mcp.yml
pkg_dir=cards/base/firefox-mcp-files
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

# current_url NAME -> the files: URL pinned for /files/NAME
current_url() {
    sed -n "s|^  - $1::||p" "$card"
}

# pin NAME URL FILE -> rewrite NAME's URL and sha256 line in the card
pin() {
    local name=$1 url=$2 file=$3 sum
    sum=$(sha256sum "$file" | cut -d' ' -f1)
    sed -i -e "s|^  - ${name}::.*|  - ${name}::${url}|" "$card"
    # The hash sits on the line after `sha256sum /files/NAME | grep -q \`.
    sed -i -e "\|sha256sum /files/${name} |{n;s|'^[0-9a-f]\{64\} '|'^${sum} '|}" "$card"
}

# check_sha256 FILE DIGEST -> fail unless FILE matches "sha256:<hex>"
check_sha256() {
    [[ $2 == sha256:* ]] || { echo "no sha256 digest for $1" >&2; exit 1; }
    echo "${2#sha256:}  $1" | sha256sum --check --strict --quiet
}

changes=()

# firefox-mcp, from npm
meta=$(curl -fsSL https://registry.npmjs.org/@mozilla/firefox-mcp/latest)
url=$(jq -er .dist.tarball <<< "$meta")
if [ "$url" != "$(current_url firefox-mcp.tgz)" ]; then
    curl -fsSL -o "$work/firefox-mcp.tgz" "$url"
    want=$(jq -er .dist.integrity <<< "$meta")
    got="sha512-$(openssl dgst -sha512 -binary "$work/firefox-mcp.tgz" | base64 -w0)"
    [ "$got" = "$want" ] || { echo "firefox-mcp integrity mismatch" >&2; exit 1; }
    pin firefox-mcp.tgz "$url" "$work/firefox-mcp.tgz"

    # Only the modules the dist imports at runtime; the geckodriver npm
    # package stays out (it downloads a binary at runtime).
    version=$(jq -er .version <<< "$meta")
    jq --arg v "$version" --argjson deps "$(jq '.dependencies
            | {"selenium-webdriver": .["selenium-webdriver"], yargs: .yargs}' <<< "$meta")" \
        '.version = $v | .dependencies = $deps' "$pkg_dir/package.json" > "$work/package.json"
    mv "$work/package.json" "$pkg_dir/package.json"
    (cd "$pkg_dir" && npm install --package-lock-only --ignore-scripts --no-audit --no-fund)
    changes+=("firefox-mcp ${version}")
fi

# geckodriver, from GitHub releases. The token goes through stdin, so it never
# shows up in a command line; without one, the API answers 403 after 60
# requests an hour from one address, and CI runners share theirs.
release=$(printf '%s' "${GH_TOKEN:+Authorization: Bearer $GH_TOKEN}" | curl -fsSL -H @- \
    https://api.github.com/repos/mozilla/geckodriver/releases/latest)
asset=$(jq -er '.assets[] | select(.name | endswith("-linux64.tar.gz"))' <<< "$release")
url=$(jq -er .browser_download_url <<< "$asset")
if [ "$url" != "$(current_url geckodriver.tar.gz)" ]; then
    curl -fsSL -o "$work/geckodriver.tar.gz" "$url"
    check_sha256 "$work/geckodriver.tar.gz" "$(jq -er .digest <<< "$asset")"
    pin geckodriver.tar.gz "$url" "$work/geckodriver.tar.gz"
    changes+=("geckodriver $(jq -er .tag_name <<< "$release")")
fi

# uBlock Origin, from AMO (Mozilla signs the xpi)
addon=$(curl -fsSL https://addons.mozilla.org/api/v5/addons/addon/ublock-origin/)
url=$(jq -er .current_version.file.url <<< "$addon")
if [ "$url" != "$(current_url ublock-origin.xpi)" ]; then
    curl -fsSL -o "$work/ublock-origin.xpi" "$url"
    check_sha256 "$work/ublock-origin.xpi" "$(jq -er .current_version.file.hash <<< "$addon")"
    pin ublock-origin.xpi "$url" "$work/ublock-origin.xpi"
    changes+=("uBlock Origin $(jq -er .current_version.version <<< "$addon")")
fi

if [ "${#changes[@]}" -eq 0 ]; then
    echo "firefox-mcp pins are current"
else
    printf '%s\n' "${changes[@]}"
fi
