# The app has no Dockerfile of its own. Its documented steps: the API from backend/, the built pages
# from frontend/ with /api passed on to it.
FROM node:22-bookworm-slim
WORKDIR /app
COPY backend/package.json backend/package-lock.json backend/
# html-pdf downloads a browser for PDFs, which no page here makes.
RUN cd backend && npm ci --ignore-scripts && npm rebuild esbuild \
  && npm install --no-save --ignore-scripts @opentelemetry/api@1 @opentelemetry/sdk-node@0.303.0 \
    @opentelemetry/instrumentation-http@0.303.0 @opentelemetry/instrumentation-express@0.75.0 @opentelemetry/instrumentation-mongodb@0.80.0
COPY frontend/package.json frontend/package-lock.json frontend/
RUN cd frontend && npm ci
COPY . .
RUN cd frontend && VITE_BACKEND_SERVER=/ npm run build
CMD ["sh", "perf/start.sh"]
