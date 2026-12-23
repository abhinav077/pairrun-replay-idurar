<!-- pairrun -->
## pairrun · ⚠️ 3 warnings · ❔ 2 inconclusive · ✅ 27 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ⚠️ | home · open | Requests | 14× | 17× | `GET /assets/:hash.js` | More requests |
| ⚠️ | invoices · open | Requests | 18× | 19× | `GET /assets/:hash.js` | More requests |
| ⚠️ | invoice · open | Requests | 16× | 17× | `GET /assets/:hash.js` | More requests |
| ❔ | invoices | Server CPU | 146 ms | 147 ms | +2% (+3 ms) (−3% … +23%) | Inconclusive |
| ❔ | invoice | TTFB | 3 ms | 3 ms | +8% (±0 ms) (+1% … +30%) | Inconclusive |

<details><summary>27 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−4% … +6%) | 10.0% |
| ✅ | home | TTFB | −6% (±0 ms) (−17% … +9%) | 19.4% |
| ✅ | home | Main-thread CPU | +1% (+2 ms) (±0% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−4 ms) (−16% … +5%) | 15.4% |
| ✅ | home | Requests in all | 28 → 31 (see the table above) | any change in every run |
| ✅ | home | Queries in all | 56, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 10, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | LCP | ±0% (+2 ms) (−1% … +1%) | 5.0% |
| ✅ | invoices | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoices | FCP | ±0% (±0 ms) (−4% … +4%) | 10.0% |
| ✅ | invoices | TTFB | −10% (±0 ms) (−16% … −3%) | 11.8% |
| ✅ | invoices | Main-thread CPU | +1% (+3 ms) (±0% … +2%) | 5.0% |
| ✅ | invoices | Requests in all | 28 → 29 (see the table above) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | invoice | CLS | ±0.000 (±0.000 … +0.006) | 0.020 |
| ✅ | invoice | FCP | ±0% (±0 ms) (−2% … +4%) | 10.0% |
| ✅ | invoice | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | invoice | Server CPU | +3% (+3 ms) (−1% … +7%) | 10.0% |
| ✅ | invoice | Requests in all | 24 → 25 (see the table above) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 7763 64-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `6d53b48f087503e5ac5c733513b0ee66a8795c42` at merge base `6d53b48`; PR: `288f7b4fa0a250206011b2c8c653970206953faa` at `288f7b4`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 10 min 54 s · raw samples: `result.json in the pairrun-results artifact`
</details>
