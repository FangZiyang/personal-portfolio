#!/bin/sh
set -eu
cd "$HOME/sites/ryanfang.cc.cd"
release="$1"
case "$release" in ''|*[!0-9a-z-]*) exit 2;; esac
export SITE_UID="$(id -u)" SITE_GID="$(id -g)"
install -d -m 700 counts
cd "releases/$release"
test -f www/index.html && test -f www/visits.js
docker compose config -q
docker compose run --no-deps --rm site -t
docker compose up -d --wait --wait-timeout 45
curl --fail -sS http://127.0.0.1:8443/index.html | grep -q 'visits.js'
ln -sfn "releases/$release" ../../current
printf 'Ready on loopback, release %s\n' "$release"
