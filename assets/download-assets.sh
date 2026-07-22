#!/usr/bin/env bash
#
# Download every site asset from the original Framer CDN into assets/.
# Run this once from anywhere with network access to framerusercontent.com:
#
#   ./assets/download-assets.sh
#
# It reads assets/manifest.tsv (local_path <TAB> source_url), fetches the
# full-resolution original for each entry, and writes it to its local path.
# Safe to re-run: existing files are re-downloaded and overwritten.

set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
repo_root="$(cd "$script_dir/.." && pwd)"
manifest="$script_dir/manifest.tsv"

cd "$repo_root"

if [[ ! -f "$manifest" ]]; then
  echo "error: manifest not found at $manifest" >&2
  exit 1
fi

fail=0
count=0

# Skip the header row, then read each tab-separated line.
tail -n +2 "$manifest" | while IFS=$'\t' read -r local_path source_url; do
  [[ -z "${local_path:-}" || -z "${source_url:-}" ]] && continue
  count=$((count + 1))
  mkdir -p "$(dirname "$local_path")"
  echo "→ $local_path"
  if ! curl -fSL --retry 3 --retry-delay 2 -o "$local_path" "$source_url"; then
    echo "  ✗ failed: $source_url" >&2
    fail=1
  fi
done

if [[ "$fail" -ne 0 ]]; then
  echo "Some downloads failed. See errors above." >&2
  exit 1
fi

echo "Done. All assets downloaded into assets/."
