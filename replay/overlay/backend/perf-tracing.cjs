// OpenTelemetry for the API: its requests and its MongoDB queries, with the standard packages. Off
// without an address to send to, which pairrun sets. The queries carry no line of the app's code:
// by the time MongoDB's driver sends one, the caller is no longer on the stack.
if (process.env.OTEL_EXPORTER_OTLP_ENDPOINT && /server\.[jt]s$/.test(process.argv[1] ?? '')) {
  const { NodeSDK } = require('@opentelemetry/sdk-node');
  const { HttpInstrumentation } = require('@opentelemetry/instrumentation-http');
  const { ExpressInstrumentation } = require('@opentelemetry/instrumentation-express');
  const { MongoDBInstrumentation } = require('@opentelemetry/instrumentation-mongodb');
  const { BatchSpanProcessor } = require('@opentelemetry/sdk-trace');
  const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-proto');
  new NodeSDK({
    spanProcessors: [new BatchSpanProcessor({ exporter: new OTLPTraceExporter(), scheduledDelayMillis: 100 })],
    instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation(), new MongoDBInstrumentation({ requireParentSpan: false })],
  }).start();
}
