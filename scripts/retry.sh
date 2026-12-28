#!/usr/bin/env bash
#
# Runs a command until it succeeds, waiting a minute between tries, so that a
# site that is down for a moment does not end a CI job.
#
# Usage: scripts/retry.sh <tries> <command> [argument...]

set -uo pipefail

tries=$1
shift
for ((try = 1; ; try++)); do
    "$@" && exit 0
    status=$?
    echo "::warning::try $try of $tries failed (exit $status): $1"
    ((try < tries)) || exit "$status"
    sleep "${RETRY_WAIT:-60}"
done
