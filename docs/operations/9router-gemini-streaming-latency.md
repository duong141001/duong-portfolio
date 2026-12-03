# Gemini 3.8 Flash streaming latency investigation

Date: 2026-10-26

## Applied change

After the user approved a global configuration change, disabled `cavemanEnabled` and `ponytailEnabled` in 9router. The model, thinking level, account routing and WARP configuration were retained. The change took effect without restarting the router or interrupting peer sessions.

## Evidence

All tests used the same account for the corresponding comparison and requested a complete space-separated list of integers 1–300.

| Test | First visible text | Output streaming |
| --- | --- | --- |
| Upstream via WARP, three samples | Median 3.630 s | Median 181.2 tokens/s |
| Upstream direct, three samples | Median 3.623 s | Median 181.0 tokens/s |
| Through router, savers on | 39.060 / 20.445 / 16.367 s | 6.482 / 6.600 / 6.023 s |
| Through router, per-request savers off | 3.253 / 4.644 / 4.255 s | 8.265 / 6.467 / 5.961 s |
| Ordinary requests after global change | 5.418 / 6.643 / 5.303 s | 5.748 / 6.104 / 6.054 s |

Each successful test returned the complete requested list. The on/off router tests were interleaved; the post-change verification occurred later. Caveman and Ponytail increased pre-output latency substantially in the isolated test; WARP did not show a consistent output-throughput penalty.

## Production context

The inspected coding session was making repeated small `Read` tool calls while retaining a large history. These tool-only responses appear as `[Empty streaming response]` in the router's text-only request-detail summary, but the client transcript confirms real tool calls. This logging label alone is not evidence that streaming output was lost.

The source request asked for adaptive thinking with maximum effort; the outgoing test continued using high thinking after the change. Model and thinking were not lowered as a latency workaround.

## Verification and rollback

Live settings readback: Caveman false, Ponytail false. RTK was already false and was preserved. The recorded outgoing short request had no injected system instructions. Three ordinary requests without `x-9router-token-saver: off` succeeded after the change.

The previous two boolean flags are backed up in SQLite `kv`, scope `maintenance`, key `gemini-latency-savers-2026-10-26T15:57:46.156Z`. Restore only those fields if rollback is requested. No API keys or account tokens are included in this report.
