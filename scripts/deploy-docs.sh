#!/bin/sh
# Copy the built docs site into docs/ and stamp asset URLs so browsers fetch new versions.
set -e
SRC=${1:-/home/claude/docsite/site}
cp "$SRC"/* docs/
V=$(date +%s)
sed -i -E "s/(href|src)=\"(tokens|bundle|docs|icons|data|app)\.(css|js)(\?v=[0-9]+)?\"/\1=\"\2.\3?v=$V\"/g" docs/index.html
