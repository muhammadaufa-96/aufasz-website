#!/usr/bin/env bash
# Starts the Playwright MCP server (browser automation for design checks and tests).
# Works on a laptop and in Claude Code cloud sessions: it uses the preinstalled
# Chromium and the session proxy when they exist.
args=(--browser chromium --headless --isolated --output-dir .playwright-mcp)
[ -x /opt/pw-browsers/chromium ] && args+=(--executable-path /opt/pw-browsers/chromium --no-sandbox)
[ -n "$HTTPS_PROXY" ] && args+=(--proxy-server "$HTTPS_PROXY" --proxy-bypass "localhost,127.0.0.1" --ignore-https-errors)
exec npx -y @playwright/mcp@0.0.86 "${args[@]}" "$@"
