#!/usr/bin/env bash
# Checks every path in docs/url-contract.md against a deployed site.
# Usage: scripts/check-urls.sh [base-url]   (default: https://new.finpath.ch)
# Prints only the paths that do NOT answer 200, 301 or 308. No output = all good.
set -euo pipefail

base="${1:-https://new.finpath.ch}"
contract="$(dirname "$0")/../docs/url-contract.md"

fail=0
while read -r path; do
  code=$(curl -s -o /dev/null -w '%{http_code}' "${base}${path}")
  case "$code" in
    200|301|308) ;;
    *) echo "$code $path"; fail=1 ;;
  esac
done < <(grep -E '^/' "$contract" | awk '{print $1}')

exit "$fail"
