#!/usr/bin/env bash
# Refresh generated listings after verifying both hosts' links.
set -e
node "$(dirname "$0")/../scripts/registration.mjs" refresh
