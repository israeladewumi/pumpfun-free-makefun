# Pump.fun 6H Paper Bot — Selective Early-Believer Momentum

[![Bounty](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![Rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/israeladewumi/pumpfun-free-makefun/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/leaderboard)
[![Reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/israeladewumi/pumpfun-free-makefun/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

Entry for the [make.fun](https://make.fun) bounty
**"Pump.fun 6H Paper Bot Sprint: Free Entry, Top 3 Win"**
(`u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8`): a deterministic
paper-trading bot for the `pumpfun-replay` template (`agent-fun/replay/v2`),
scored by net PnL on a frozen 6-hour pump.fun replay window.

## Strategy

Reactive strength-buying at 2-slot latency has roughly zero gross edge before
the ~2.5% round-trip curve fees, so the bot is selective and keeps the loss on
a false start small:

- **Early-believer entry.** On young bonding curves (first ~45 slots), buy a
  small first tranche only when several distinct external buyers have arrived
  after a clean, unbundled launch: net inflow over the last 10 slots, a minimum
  holder count, a bounded dev buy, no large sell yet, price rising but not
  vertical, and the last trade a buy.
- **Confirmation scaling.** Size is added only while the position confirms:
  staged adds at +12% and +30% liquidation value, plus accumulation adds while
  the position holds up and inflow continues, up to a 2.0 SOL stake per coin
  and 7 SOL total exposure.
- **Exits.** A 12% stop-loss, a trailing stop armed at +10%, a take-profit
  ladder that banks 25% at +30% and then moves the stop to breakeven, a
  flow-fade exit, a creator-dump exit, and a time stop that extends only for
  positions already up 20%.

## Guardrails by construction

- A pacing program opens small probe round trips on liquid curves whenever
  the count of ≥0.01 SOL round-trip coins lags the pace needed for 30 coins
  by the 5-hour mark (the bar is 20).
- An equity guard halves sizes below 8.2 SOL and halts new entries below
  7.2 SOL, long before drawdown could approach the 50% cap. Measured max
  drawdown on the dev window is under 5%.
- A market-heat regime gate scales or halts entries when recent coins stop
  running.

## Determinism

No clock reads, no randomness, no environment reads. Iteration is over
insertion-ordered maps fed by the batch stream, and entry candidates are
ranked by a total order (score, then mint) before orders are emitted. Two
executions produce byte-identical action logs.

## Layout

- `main.ts` — entrypoint run by the grader (`node /bot/main.ts`).
- `strategy.ts` — the strategy and its tuned parameters.
- `vendor/makefun-bot.ts` — the kit's TypeScript SDK (vendored).
- `research/` — offline event studies and the walk-forward harness used to
  tune parameters across four 6-hour windows; not imported by the bot.

## Licence

MIT — see `LICENSE`.
