#!/usr/bin/env bash
# Quick static server using Python (needs Python 3)
cd "$(dirname "$0")/dist"
python -m http.server 5173