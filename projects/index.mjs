// Order here is the order on the homepage. Each project gets one card there and its own page.
import gobot from './gobot/index.mjs';
import dobot from './dobot/index.mjs';
import pddm from './pddm/index.mjs';
import multiRobot from './multi-robot/index.mjs';
import llmJudge from './llm-judge/index.mjs';
import praxis from './praxis/index.mjs';

export default [gobot, praxis, dobot, llmJudge, pddm, multiRobot];
