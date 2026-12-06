#!/usr/bin/env bash
# Gets Undergrowth onto a Linux computer (Ubuntu, Mint or another Debian-based
# one, on an ordinary PC processor) in one go. Run it by pasting this line into
# a terminal:
#
#   bash -c "$(curl -fsSL https://raw.githubusercontent.com/colepurbaugh/undergrowth-docs/main/get-undergrowth.sh)"
#
# It downloads the newest release from github.com/colepurbaugh/undergrowth-releases
# into ~/Undergrowth, unpacks it, and runs its installer, which puts an
# Undergrowth icon on the desktop. No GitHub account is needed. After that,
# updates come through the Update button on Undergrowth's Data page.
set -euo pipefail

releases="https://github.com/colepurbaugh/undergrowth-releases/releases/latest/download"
home="$HOME/Undergrowth"

step() { printf '\n\033[1;32m== %s\033[0m\n' "$*"; }
fail() { printf '\n\033[1;31m%s\033[0m\n' "$*"; exit 1; }

command -v apt-get >/dev/null || fail "This needs a Debian-based Linux, such as Ubuntu or Mint."
[[ "$(uname -m)" == x86_64 ]] || fail "This is for an ordinary PC (x86-64). For a Raspberry Pi, a card is made for it instead."

if compgen -G "$home/undergrowth-*/app" >/dev/null; then
  # Already installed: set the version it runs up again (icons, permissions, and
  # from 3.11.3 on, starting with the computer). Nothing is downloaded; updates
  # are on its Data page.
  current="$(cat "$home/current.txt" 2>/dev/null)"
  [[ -n "$current" && -f "$home/$current/app/linux/install.sh" ]] ||
    current="$(cd "$home" && ls -1d undergrowth-*/ | sed 's|/$||' | sort -V | tail -1)"
  step "Undergrowth is already installed in $home. Setting $current up again"
  exec bash "$home/$current/app/linux/install.sh"
fi

step "Finding the newest version"
version=$(curl -fsSL "$releases/latest.json" | sed -n 's/^  "version": "\([0-9.]*\)",*$/\1/p')
[[ -n "$version" ]] || fail "Couldn't find the newest version on GitHub. Is this computer on the internet?"
file="undergrowth-$version-linux-x64.tar.gz"
echo "Undergrowth $version"

step "Downloading $file (about 85 MB)"
mkdir -p "$home"
curl -fL --progress-bar -o "$home/$file" "$releases/$file" || fail "The download didn't finish. Paste the line again to try again."

step "Unpacking it into $home"
tar -xzf "$home/$file" -C "$home"
rm -f "$home/$file"

bash "$home/undergrowth-$version/app/linux/install.sh"
