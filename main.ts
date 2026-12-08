// Pump.fun 6H Paper Bot Sprint entry: selective momentum with confirmation
// scaling (see strategy.ts). Run by the grader as `node /bot/main.ts`.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
