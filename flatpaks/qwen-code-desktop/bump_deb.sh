#!/usr/bin/env bash
# Points files/release at the newest stable desktop-v* .deb of QwenLM/qwen-code
# ("url sha256") and prints its tag. Runs outside the container build, where
# GH_TOKEN is available: unauthenticated API calls from CI runners get a 403.
# Usage: bump_deb.sh [release-file]
set -euo pipefail

release=${1:-"$(dirname "$0")/files/release"}

# Header through stdin, so the token never shows up in a command line.
releases=$(printf '%s' "${GH_TOKEN:+Authorization: Bearer $GH_TOKEN}" | curl -fsSL -H @- \
    'https://api.github.com/repos/QwenLM/qwen-code/releases?per_page=30')
read -r tag url digest < <(jq -er '[.[] | select(.draft == false
      and .prerelease == false and (.tag_name | startswith("desktop-v")))][0]
    | .tag_name as $tag | .assets[] | select(.name | endswith("_amd64.deb"))
    | "\($tag) \(.browser_download_url) \(.digest)"' <<< "$releases")
if [[ ! ${digest:-} =~ ^sha256:[0-9a-f]{64}$ ]]; then
    echo "failed to read a sha256 digest for Qwen Code Desktop ${tag:-?}" >&2
    exit 1
fi

printf '%s %s\n' "$url" "${digest#sha256:}" > "$release"
echo "$tag"
