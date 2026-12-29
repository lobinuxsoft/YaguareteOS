#!/usr/bin/env bash
#
# Makes room for week 53 in ludos' table of package updates.
#
# `ludos bootc create` keeps one column per ISO week, numbered from 1, in a
# table of 53 columns numbered from 0. 2026 has a week 53 (December 28 to
# January 3): one package updated in it ends the build with "IndexError: index
# 53 is out of bounds", once everything is compiled, and keeps doing so for the
# year in which that update counts.
#
# Does nothing to a ludos that already has the room. Remove this script when
# upstream does.
#
# Usage: scripts/ludos-week-53.sh [ludos checkout] [python]

set -euo pipefail

ludos=${1:-ludos}
python=${2:-venv/bin/python}

sed -i -E 's/^( +n_segments = )106$/\1108/; s/^( +n_segments = )53$/\154/' \
    "$ludos/src/ludos/rechunk/utils.py"

# Say so now, not after hours of compiling.
"$python" -I - <<'EOF'
from datetime import datetime, timedelta
from types import SimpleNamespace
from unittest import mock

from ludos.rechunk import utils

# Every day of a year that holds a week 53, seen from its last day.
last = datetime(2027, 1, 3, 12)
days = [last - timedelta(days=n) for n in range(365)]
assert any(day.isocalendar()[1] == 53 for day in days)
package = SimpleNamespace(index=0, updates=days, dedicated=False, name="test")
with mock.patch.object(utils, "datetime", mock.Mock(now=lambda: last)):
    for biweekly in (False, True):
        utils.get_update_matrix([package], biweekly)
print("ludos has room for week 53.")
EOF
