<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 28 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | invoices | TTFB | 3 ms | 3 ms | +7% (±0 ms) (−6% … +23%) | Inconclusive |

<details><summary>28 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | +2% (+2 ms) (−3% … +8%) | 10.0% |
| ✅ | home | TTFB | −18% (−1 ms) (−30% … −3%) | 25.1% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−10% … +15%) | 19.2% |
| ✅ | home | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 56, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 10, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | LCP | ±0% (−4 ms) (−1% … ±0%) | 5.0% |
| ✅ | invoices | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoices | FCP | ±0% (±0 ms) (−5% … +3%) | 10.0% |
| ✅ | invoices | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | invoices | Server CPU | −2% (−2 ms) (−7% … +1%) | 12.5% |
| ✅ | invoices | Requests in all | 28, unchanged (every run) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | LCP | ±0% (+4 ms) (±0% … +1%) | 5.0% |
| ✅ | invoice | CLS | ±0.000 (−0.006 … ±0.000) | 0.020 |
| ✅ | invoice | FCP | −3% (−2 ms) (−5% … ±0%) | 10.0% |
| ✅ | invoice | TTFB | −1% (±0 ms) (−13% … +9%) | 16.8% |
| ✅ | invoice | Main-thread CPU | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | invoice | Server CPU | ±0% (±0 ms) (−1% … +3%) | 10.0% |
| ✅ | invoice | Requests in all | 24, unchanged (every run) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V74 80-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `e81bf27f14f70ec824705d6e93dafb3ba5e3ad74` at merge base `e81bf27`; PR: `44a20f3849377d43e95b7ccf48449577d667867d` at `44a20f3`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 9 min 14 s · raw samples: `result.json in the pairrun-results artifact`
</details>
