#!/bin/sh
# The API on 8888 with tracing, and the built pages on 3000. If either stops, both do.
cd /app/backend
export NODE_OPTIONS="$NODE_OPTIONS --require /app/backend/perf-tracing.cjs"
# Older versions have no build step.
if grep -q '"build"' package.json; then npm run build; fi
PORT=8888 npm start &
i=0
until node -e 'fetch("http://127.0.0.1:8888/").then(() => process.exit(0), () => process.exit(1))'; do
  i=$((i + 1)); [ "$i" -gt 60 ] && exit 1; sleep 1
done
unset OTEL_EXPORTER_OTLP_ENDPOINT
export NODE_OPTIONS="${NODE_OPTIONS%% --require /app/backend/perf-tracing.cjs}"
cd /app/frontend && exec npx vite preview --host 0.0.0.0 --port 3000 --strictPort
