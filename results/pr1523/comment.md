<!-- pairrun -->
## pairrun · ⛔ 3 regressions · ⚠️ 5 warnings · ❔ 3 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 256 ms | 1,072 ms | +324% (+830 ms) (+306% … +338%) | Regression |
| ⛔ | invoices | LCP | 248 ms | 1,068 ms | +321% (+797 ms) (+305% … +333%) | Regression |
| ⛔ | invoice | LCP | 212 ms | 1,110 ms | +421% (+892 ms) (+408% … +432%) | Regression |
| ⚠️ | invoice | Main-thread CPU | 217 ms | 230 ms | +5% (+12 ms) (+2% … +8%) | Slower |
| ⚠️ | home · open | Requests | 0× | 1× | `GET /assets/dayjs.:hash.js` | New request |
| ⚠️ | invoices · open | Requests | 0× | 1× | `GET /assets/dayjs.:hash.js` | New request |
| ⚠️ | invoices · open | Database | 1.2 ms each | 2.3 ms each (1.9×) | `mongodb find adminpasswords` | Slower query (MongoDB) |
| ⚠️ | invoice · open | Requests | 14× | 15× | `GET /assets/:hash.js` | More requests |
| ❔ | home | Main-thread CPU | 259 ms | 282 ms | +6% (+16 ms) (+1% … +11%) | Inconclusive |
| ❔ | invoices | FCP | 68 ms | 72 ms | +3% (+2 ms) (−3% … +11%) | Inconclusive |

…and 3 more in the raw results.

🖼️ **home:** LCP element `div > div > div > h3.ant-typography.css-nsjaak` (base: `aside.ant-layout-sider.ant-layout-sider-light > div.ant-layout-sider-children > div.logo > img` · `/assets/logo-text-B-YMIDGj.svg`)

🖼️ **invoices:** LCP element `div > div > div > h3.ant-typography.css-nsjaak` (base: `aside.ant-layout-sider.ant-layout-sider-light > div.ant-layout-sider-children > div.logo > img` · `/assets/logo-text-B-YMIDGj.svg`)

🖼️ **invoice:** LCP element `div > div > div > h3.ant-typography.css-nsjaak` (base: `aside.ant-layout-sider.ant-layout-sider-light > div.ant-layout-sider-children > div.logo > img` · `/assets/logo-text-B-YMIDGj.svg`)

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | +0.001 (+0.001 … +0.001) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−7% … +3%) | 10.0% |
| ✅ | home | TTFB | +3% (±0 ms) (−9% … +18%) | 35.9% |
| ✅ | home | Server CPU | ±0% (±0 ms) (−8% … +9%) | 13.4% |
| ✅ | home | Requests in all | 28 → 27 (see the table above) | any change in every run |
| ✅ | home | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | CLS | +0.001 (+0.001 … +0.001) | 0.020 |
| ✅ | invoices | TTFB | −2% (±0 ms) (−11% … +12%) | 18.4% |
| ✅ | invoices | Server CPU | +4% (+4 ms) (−4% … +16%) | 20.5% |
| ✅ | invoices | Requests in all | 28 → 27 (see the table above) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | CLS | +0.001 (−0.003 … +0.006) | 0.020 |
| ✅ | invoice | FCP | ±0% (±0 ms) (−3% … +6%) | 10.0% |
| ✅ | invoice | TTFB | +1% (±0 ms) (−8% … +12%) | 17.8% |
| ✅ | invoice | Server CPU | +5% (+4 ms) (−2% … +16%) | 19.8% |
| ✅ | invoice | Requests in all | 22 → 23 (see the table above) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- invoices · open: base `diagnostics/invoices-base-130.step-1.png`, PR `diagnostics/invoices-pr-131.step-1.png`
- invoice · open: base `diagnostics/invoice-base-134.step-1.png`, PR `diagnostics/invoice-pr-135.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `ab31e8e917a06c39065212946d06b1233c4427b5` at merge base `ab31e8e`; PR: `b4e3e5f9880a0a9ec672bb4096f881616df57bf7` at `b4e3e5f`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 12 s · raw samples: `result.json in the pairrun-results artifact`
</details>
