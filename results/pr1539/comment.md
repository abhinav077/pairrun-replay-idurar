<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 28 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | invoice | TTFB | 3 ms | 3 ms | +4% (±0 ms) (−7% … +18%) | Inconclusive |

ℹ️ 2 pairs left out: the CPU speed check just before them was more than 20% off this run's usual speed, so the machine was busy with something else.

<details><summary>28 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (±0 ms) (±0% … +1%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | ±0% (±0 ms) (−6% … +3%) | 10.0% |
| ✅ | home | TTFB | −6% (±0 ms) (−18% … +11%) | 27.6% |
| ✅ | home | Main-thread CPU | ±0% (−1 ms) (−1% … +1%) | 5.0% |
| ✅ | home | Server CPU | −1% (−1 ms) (−6% … +8%) | 14.5% |
| ✅ | home | Requests in all | 27, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | LCP | ±0% (±0 ms) (−1% … +1%) | 5.0% |
| ✅ | invoices | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoices | FCP | −3% (−2 ms) (−6% … +3%) | 10.0% |
| ✅ | invoices | TTFB | ±0% (±0 ms) (−16% … +8%) | 26.1% |
| ✅ | invoices | Main-thread CPU | +1% (+2 ms) (±0% … +3%) | 5.0% |
| ✅ | invoices | Server CPU | ±0% (±0 ms) (−7% … +5%) | 18.2% |
| ✅ | invoices | Requests in all | 27, unchanged (every run) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | LCP | ±0% (±0 ms) (±0% … ±0%) | 5.0% |
| ✅ | invoice | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoice | FCP | ±0% (±0 ms) (−3% … +5%) | 10.0% |
| ✅ | invoice | Main-thread CPU | ±0% (−1 ms) (−2% … +2%) | 5.0% |
| ✅ | invoice | Server CPU | +1% (±0 ms) (−3% … +4%) | 10.4% |
| ✅ | invoice | Requests in all | 23, unchanged (every run) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `f318c7456d57e9a879c99dde9b43dd6404be4fae` at merge base `f318c74`; PR: `49166001ed9c6075c21a62b4cdc8fbefc4abb8d3` at `4916600`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 43 s · raw samples: `result.json in the pairrun-results artifact`
</details>
