#!/bin/zsh
set -e
cd -- "${0:A:h}"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if /usr/bin/curl -q --silent --fail --max-time 1 --noproxy '*' http://127.0.0.1:4173/site.webmanifest | /usr/bin/grep -q 'Shenqiu (Henry) Huang'; then
  exec /usr/bin/open 'http://127.0.0.1:4173/'
fi
if ! command -v node >/dev/null; then
  echo "请安装 Node.js 20 或更高版本。"
  exit 1
fi
exec node preview.mjs --open
