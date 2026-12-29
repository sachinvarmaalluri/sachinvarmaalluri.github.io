// PDDM reproduction, Oct to Dec 2026. Figures come from the team's final report.
const m = (f) => `/media/pddm/${f}`;
// The clip is from the original authors' Apache-2.0 release. To use the team's own run, replace
// task.mp4 and task.webp, then remove `credit` and update the caption below.
const task = { video: m('task.mp4'), poster: m('task.webp'), w: 460, h: 580, alt: 'A simulated robot hand rotating two balls in its palm', credit: 'Clip: original PDDM authors' };

export default {
  slug: 'pddm',
  areas: ['AI', 'Robotics'],
  title: 'Dexterous Hand',
  tagline: 'Manipulation with Deep Dynamics Models',
  seoTitle: 'Dexterous Manipulation with Deep Dynamics Models (PDDM)',
  seoDescription: 'Model-based reinforcement learning for a simulated Shadow Hand: learned dynamics, model predictive control, and an honest look at the results.',
  status: 'complete',
  tag: 'Reinforcement Learning',
  date: '2026-12',
  dateLabel: 'Oct – Dec 2026',
  context: 'Team project with Praharsh Gurudatta and Khushi Thakare, Arizona State University',
  summary: 'Teaching a simulated robot hand to rotate two balls by learning how they move, then planning ahead.',
  technologies: ['Model-based RL', 'Model predictive control', 'MuJoCo', 'Python', 'Shadow Hand'],
  github: 'https://github.com/PraharshG/pddm',
  report: null,

  image: { src: m('tracking.webp'), w: 1120, h: 720, alt: 'Chart of tracking score against training data, rising from about −0.10 to −0.03 over 200 iterations.' },
  cardMedia: task,
  ogImage: m('og.jpg'),

  metrics: [
    { value: '0 → 33', label: 'of 40 trials lasting all 100 actions, before and after training' },
    { value: '67.8%', label: 'lower tracking error at the end of a trial' },
    { value: '38 / 40', label: 'trials completed in a separate, shorter 40-action test' },
    { value: '14,700', label: 'model predictions behind every action' },
  ],

  sections: [
    {
      id: 'task', title: 'The task',
      blocks: [
        { type: 'split', clip: task, caption: 'The Baoding ball task. This clip is from the original authors’ code release, not our trained model.',
          points: [
            ['Two loose balls', 'The hand must keep both balls in its palm while moving them around in a circle. Nothing holds them in place.'],
            ['Contact keeps changing', 'Fingers touch and release the balls constantly, so the motion is very hard to write down as equations.'],
            ['A huge search', 'With 24 joints and seven steps of planning, every decision has 168 numbers to choose.'],
          ] },
      ],
    },
    {
      id: 'method', title: 'Learn the physics, then plan with it',
      intro: 'The project reproduces PDDM, a published method. The hand has no fixed policy. It learns to predict what happens next, and replans after every action.',
      blocks: [
        { type: 'steps', items: [
          ['Observe', 'Read 40 numbers: finger joints, both balls and their targets.'],
          ['Imagine', 'Sample 700 smooth action sequences, each seven steps long.'],
          ['Score', 'Three neural networks predict each outcome. Dropping a ball costs the most.'],
          ['Act', 'Blend the best plans, take only the first action, then look again.'],
          ['Learn', 'After 40 trials, add the new data and retrain all three networks.'],
        ] },
        { type: 'columns', items: [
          ['Dynamics model', 'Three networks learn how the 40 observations change after an action, rather than predicting the next state from scratch.', '64 → 500 → 500 → 40'],
          ['Planner', 'An MPPI-style controller weights every sampled sequence by its predicted score instead of picking a single winner.', '700 samples, 7-step horizon'],
          ['Training data', 'Swapping the two balls in each example doubles the training data without running more simulation.', '200 iterations, 492,889 observations'],
        ] },
      ],
    },
    {
      id: 'results', title: 'Results',
      intro: 'Over 200 training iterations, the hand went from dropping a ball after about 15 actions to lasting about 91 out of 100.',
      blocks: [
        { type: 'bars', max: 40, rows: [['Before training', 0, '0 / 40'], ['Halfway', 6, '6 / 40'], ['After 200 iterations', 33, '33 / 40']], caption: 'Trials that lasted all 100 actions without a drop' },
        { type: 'strip', two: true, items: [
          { src: m('tracking.webp'), w: 1120, h: 720, alt: 'Tracking score rising from about −0.10 to −0.03 as training data grows to nearly 500,000 points.', caption: 'Tracking score: closer to zero is better' },
          { src: m('reward.webp'), w: 1120, h: 720, alt: 'Reward per trial rising from about −515 to −97 as training data grows, with a wide shaded band.', caption: 'Reward per trial: the wide band shows that drops still happen' },
        ] },
        { type: 'note', text: 'Lines are the mean of 40 trials and shading is one standard deviation, all from one training run.' },
      ],
    },
    {
      id: 'changes', title: 'What we changed and checked',
      blocks: [
        { type: 'columns', items: [
          ['Larger networks', 'Hidden layers went from 250 to 500 units, matching the paper rather than the released code.', '2 × 250 → 2 × 500'],
          ['Less smoothing', 'The action filter was raised to the paper’s value, so new samples count for more.', 'β 0.6 → 0.7'],
          ['Paper versus code', 'We documented where the released code differs from the paper, including its reward and how it filters actions.', 'Reproducibility'],
        ] },
      ],
    },
    {
      id: 'limits', title: 'What the results don’t show',
      intro: 'Reproducing a paper also means being clear about how far the evidence goes.',
      blocks: [
        { type: 'columns', items: [
          ['One training run', 'More random seeds are needed before calling the improvement reliable.'],
          ['Holding isn’t rotating', 'Lasting 100 actions means no ball was dropped. It doesn’t prove accurate, repeated rotation.'],
          ['Simulation only', 'Nothing here was tested on a real hand, where friction, sensing and delay would differ.'],
        ] },
        { type: 'source' },
      ],
    },
  ],
};
