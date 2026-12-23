<!-- pairrun -->
## pairrun · ⛔ 3 regressions · ⚠️ 1 warning · ❔ 3 inconclusive · ✅ 22 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⛔ | home | LCP | 1,294 ms | 1,896 ms | +47% (+607 ms) (+46% … +48%) | Regression |
| ⛔ | invoices | LCP | 1,146 ms | 1,764 ms | +54% (+622 ms) (+54% … +55%) | Regression |
| ⛔ | invoice | LCP | 1,194 ms | 1,804 ms | +51% (+608 ms) (+50% … +52%) | Regression |
| ⚠️ | invoice | Main-thread CPU | 324 ms | 347 ms | +7% (+23 ms) (+6% … +8%) | Slower |
| ❔ | invoices | TTFB | 3 ms | 3 ms | +4% (±0 ms) (−4% … +19%) | Inconclusive |
| ❔ | invoices | Server CPU | 144 ms | 154 ms | +6% (+9 ms) (+3% … +10%) | Inconclusive |
| ❔ | invoice | Server CPU | 119 ms | 131 ms | +12% (+14 ms) (+8% … +32%) | Inconclusive |

🖼️ **home:** LCP element `div.dashboard-page > div > div > h2.ant-typography.css-nsjaak` (the same on base)

🖼️ **invoices:** LCP element `div > div > div > h3.ant-typography.css-nsjaak` (the same on base)

🖼️ **invoice:** LCP element `div > div > div > h3.ant-typography.css-nsjaak` (the same on base)

🐢 **home** · slower on the server: `GET /api/setting/listAll` 9 ms → 629 ms

🐢 **invoices** · slower on the server: `GET /api/setting/listAll` 8 ms → 628 ms

🐢 **invoice** · slower on the server: `GET /api/setting/listAll` 7 ms → 627 ms

<details><summary>22 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | home | TTFB | −2% (±0 ms) (−13% … +15%) | 19.6% |
| ✅ | home | Main-thread CPU | +1% (+4 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | +4% (+8 ms) (−13% … +9%) | 15.2% |
| ✅ | home | Requests in all | 31, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 56, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 10, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoices | FCP | +2% (+2 ms) (−2% … +6%) | 10.0% |
| ✅ | invoices | Main-thread CPU | +2% (+7 ms) (+1% … +2%) | 5.0% |
| ✅ | invoices | Requests in all | 29, unchanged (every run) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | CLS | +0.006 (+0.006 … +0.011) | 0.020 |
| ✅ | invoice | FCP | +1% (+1 ms) (−2% … +4%) | 10.0% |
| ✅ | invoice | TTFB | −5% (±0 ms) (−20% … +15%) | 26.5% |
| ✅ | invoice | Requests in all | 25, unchanged (every run) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … +4.6); base ±0.0 MB/loop, PR ±0.0 MB/loop | 5.3 MB/loop |
</details>

<details><summary>Screenshots of the slower flows</summary>

In the results folder, next to result.json:

- home · open: base `diagnostics/home-base-126.step-1.png`, PR `diagnostics/home-pr-127.step-1.png`
- invoices · open: base `diagnostics/invoices-base-130.step-1.png`, PR `diagnostics/invoices-pr-131.step-1.png`
- invoice · open: base `diagnostics/invoice-base-134.step-1.png`, PR `diagnostics/invoice-pr-135.step-1.png`
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `e5f9ed9eb130b5d18439d50136026aeb4fe6cf89` at merge base `e5f9ed9`; PR: `78eaf7f76c8915fd4f6e3429d64abeb6928cf42a` at `78eaf7f`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 10 min 52 s · raw samples: `result.json in the pairrun-results artifact`
</details>
