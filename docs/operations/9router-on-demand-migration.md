# 9router On-Demand migration

Date: 2026-10-26

## Result

9router now runs on an EC2 On-Demand `t3a.medium` in `ap-southeast-2b` instead of Spot. The original EBS data and Elastic IP were retained.

| Resource | Identifier |
| --- | --- |
| On-Demand instance | `i-0d24b47c0dc43b0ec` |
| Root/data volume | `vol-07fde85edfe009d89` |
| Elastic IP | `52.62.18.127` |
| EIP allocation | `eipalloc-0cb3ed1c434abbcd4` |
| Completed pre-migration snapshot | `snap-0c63eeff05123b16a` |
| Launch template | `lt-06036744166ae34c4`, version `1` |

The old Spot instance `i-09d24e1eee0143153` was stopped before moving the data volume, its persistent Spot request `sir-cn3qqfeh` was cancelled, and the empty instance was terminated. The temporary launch root volume `vol-02b68f1966258e455` was deleted after detachment. The retained data volume has `DeleteOnTermination=false`.

## Watchdog and access

The Windows scheduled watchdog was paused during migration, updated to the new instance, and re-enabled. Relaunch now creates On-Demand instances rather than Spot. Orphan Spot cleanup is skipped for the On-Demand configuration. Its scheduled verification returned exit code 0.

SSH host keys were verified using AWS console output before updating the local trust record. The migration template sets `ssh_deletekeys: false` to preserve existing keys when moving the data volume. The supervised SSH tunnel still exposes only the local port `20129`.

## Verification

- AWS instance lifecycle is absent/null, indicating On-Demand rather than `spot`.
- EC2 instance, system and attached-EBS checks: `ok`.
- 9router container: running.
- WARP containers: 15/15 healthy.
- Dashboard through `localhost:20129`: HTTP 307 redirect.
- Chat through `localhost:20129/v1/chat/completions`, model `ag/claude-opus-4-6-thinking`: `OK`, 4.087 seconds.
- Watchdog syntax: passed on PowerShell 5.1 and 7.
- Watchdog profile On-Demand launch authorization: `RunInstances --dry-run` returned `DryRunOperation`.

The pre-migration snapshot was verified `completed` / `100%`. Full automated recovery was not deliberately triggered against the live service.

## Recovery notes

The durable original volume is the primary data source. Before another manual migration, disable the watchdog to avoid simultaneous recovery. Reattach the volume in the same availability zone, retain `DeleteOnTermination=false`, reassign the existing EIP, update the watchdog instance ID, and verify chat before enabling the watchdog again.

The watcher configuration contains credentials and must not be copied into this repository. Its feature documentation is `C:/Users/kudos/.claude/features/aws-watchdog.md`.
