<!-- pairrun -->
## pairrun · ❔ 1 inconclusive · ✅ 28 passed

| | Flow · step | Metric | Base | PR | Change | Verdict |
|---|---|---|---|---|---|---|
| ❔ | invoice | Server CPU | 86 ms | 92 ms | +1% (+1 ms) (−2% … +13%) | Inconclusive |

ℹ️ 1 pair left out: the CPU speed check just before it was more than 20% off this run's usual speed, so the machine was busy with something else.

ℹ️ Environment drift: LCP in "home" fell with run order on both sides (τ −0.58 base, −0.64 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: FCP in "home" fell with run order on both sides (τ −0.51 base, −0.57 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ LCP in "invoices" fell with run order on base only (τ −0.51), not on PR: likely base's own behaviour, such as something that grows with each run.

ℹ️ Environment drift: FCP in "invoices" fell with run order on both sides (τ −0.50 base, −0.59 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ Environment drift: LCP in "invoice" fell with run order on both sides (τ −0.62 base, −0.53 PR). Pairing cancels drift both sides share, but the machine wasn't steady.

ℹ️ FCP in "invoice" fell with run order on base only (τ −0.61), not on PR: likely base's own behaviour, such as something that grows with each run.

<details><summary>28 passed · smallest change this run could catch</summary>

| | Flow · step | Metric | Change | Could catch |
|---|---|---|---|---|
| ✅ | home | LCP | ±0% (−6 ms) (−1% … ±0%) | 5.0% |
| ✅ | home | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | home | FCP | −3% (−2 ms) (−8% … ±0%) | 10.0% |
| ✅ | home | TTFB | −10% (±0 ms) (−18% … +3%) | 18.7% |
| ✅ | home | Main-thread CPU | ±0% (−2 ms) (−3% … +2%) | 5.0% |
| ✅ | home | Server CPU | −2% (−2 ms) (−13% … +9%) | 18.2% |
| ✅ | home | Requests in all | 31, unchanged (every run) | any change in every run |
| ✅ | home | Queries in all | 56, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | home | Server calls in all | 10, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoices | LCP | ±0% (−2 ms) (−1% … ±0%) | 5.0% |
| ✅ | invoices | CLS | ±0.000 (±0.000 … ±0.000) | 0.020 |
| ✅ | invoices | FCP | ±0% (±0 ms) (−5% … +5%) | 10.0% |
| ✅ | invoices | TTFB | +5% (±0 ms) (−7% … +19%) | 19.2% |
| ✅ | invoices | Main-thread CPU | −1% (−3 ms) (−3% … +1%) | 5.0% |
| ✅ | invoices | Server CPU | −4% (−5 ms) (−12% … +1%) | 16.1% |
| ✅ | invoices | Requests in all | 29, unchanged (every run) | any change in every run |
| ✅ | invoices | Queries in all | 20, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoices | Server calls in all | 5, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | invoice | LCP | +1% (+8 ms) (±0% … +1%) | 5.0% |
| ✅ | invoice | CLS | ±0.000 (−0.006 … ±0.000) | 0.020 |
| ✅ | invoice | FCP | +3% (+2 ms) (−1% … +6%) | 10.0% |
| ✅ | invoice | TTFB | −5% (±0 ms) (−17% … +11%) | 24.7% |
| ✅ | invoice | Main-thread CPU | ±0% (+1 ms) (−1% … +2%) | 5.0% |
| ✅ | invoice | Requests in all | 25, unchanged (every run) | any change in every run |
| ✅ | invoice | Queries in all | 14, unchanged (every run) | +5 queries or +20% in a step, in every run |
| ✅ | invoice | Server calls in all | 4, unchanged (every run) | +5 calls or +20% in a step, in every run |
| ✅ | home | Memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
| ✅ | home | Server memory growth | ±0.0 MB/loop (±0.0 … ±0.0); base ±0.0 MB/loop, PR ±0.0 MB/loop | 0.5 MB/loop |
</details>

<details><summary>How this was measured</summary>

20 pairs (checked at 20: every blocking metric decided), alternating (base, PR, PR, base…) on one machine (GitHub-hosted, 4 vCPUs, AMD EPYC 9V45 96-Core Processor), one warm-up per side thrown away, fresh browser context every run. Browser: chromium 161.0.8219.4.
All flows ran: there's no flow coverage for this merge base yet (the warm workflow on the default branch records it).
Base: `cc9154c48b1d895d727875af28e389e0fde08bad` at merge base `cc9154c`; PR: `7c3ba22d3309576b044e9c639cc2c207fcda5c90` at `7c3ba22`. Started with Docker Compose; the side not being measured was paused.
Server spans: MongoDB queries and outgoing calls from OpenTelemetry (the app's own OpenTelemetry and pairrun's Node preload).
Third parties blocked on both sides: 1 domain (`fonts.gstatic.com`).
Paired Wilcoxon + Hodges-Lehmann with a bootstrap interval; Holm-corrected for LCP and CLS, Benjamini-Hochberg for the rest.
Requests and errors are exact counts per flow step (each step waits until the network is quiet). A finding is reported only if it shows in every PR run and in no base run; a new error, in at least half of the PR runs and no base run.
Memory: "home" looped 6 times in one page (back to its start page through the app's own links), 5 runs per side; after each loop, garbage collection, then the JS heap. Growth per loop is the slope over loops 2–6; it warns when the PR grows more than base, significantly and by at least 0.5 MB per loop, and never blocks.
Server memory: after each of those loops the app's Node processes also collected garbage and reported their heap, compared the same way.
The diagnostic runs also recorded CPU profiles (a sample every 250 µs, browser and Node server). A function counts as slower when both PR runs spent more time in it than both base runs, by at least 5 ms and 20%; it explains a CPU result but never decides one. Those runs record coverage too, which keeps V8 from optimizing, so a function's times there are larger than in the timed runs: compare base's with the PR's.
Database queries are counted per flow step from the server spans above (and from Postgres's statement log for a Postgres database); a query's shape is its text with the values stripped. The time after a count (`24× · 14 ms`) is how long those queries kept the page waiting: each query's own time plus the wait until the next one, up to 10 ms.
A query is slower when its time per execution is at least 50% longer over the pairs (the interval's lower end) and costs at least 2 ms more per run; that warns, and blocks when Postgres's plan for it has a new full scan.
Took 8 min 57 s · raw samples: `result.json in the pairrun-results artifact`
</details>
