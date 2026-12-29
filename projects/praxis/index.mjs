// PRAXIS, Agentic AI course, Spring 2026. Scores come from the results table in the team's final slide deck (7 May 2026).
// The example lesson was produced by running the project's distill.py on a made-up request.
const card = { src: '/media/praxis/card.svg', w: 960, h: 600, alt: 'Past tasks, some that worked and one that failed, become a lesson card with no private IDs, which helps the same model on a new task.' };

export default {
  slug: 'praxis',
  areas: ['AI'],
  title: 'PRAXIS',
  tagline: 'AI Agents That Learn From Experience',
  seoTitle: 'PRAXIS: Procedural Memory for Tool-Calling AI Agents',
  seoDescription: 'A memory system that turns an AI agent’s past tasks into reusable lessons, so it can improve without retraining the model.',
  status: 'complete',
  tag: 'LLM Agents',
  date: '2026-05',
  dateLabel: 'Spring 2026',
  context: 'Team project, Arizona State University',
  myRole: 'I was one of four lead developers, focused on procedural memory.',
  summary: 'We gave AI agents a memory that turns past tasks into short, reusable lessons, so they can improve without retraining the model.',
  technologies: ['Python', 'LLM agents', 'Retrieval', 'vLLM', 'Qwen2.5-14B', 'τ-bench', 'BFCL'],
  github: null,
  report: null,
  sourceNote: 'The code is in a teammate’s repository.',

  image: card,
  cardImage: card,
  ogImage: '/media/praxis/og.jpg',

  metrics: [
    { value: '0', label: 'model retraining: the language model never changes' },
    { value: '4', label: 'agents compared, all using the same model and tools' },
    { value: 'Top 5', label: 'lessons picked for the task, refreshed every two steps' },
    { value: '3 of 3', label: 'benchmarks where PRAXIS scored highest, by small margins' },
  ],

  sections: [
    {
      id: 'idea', title: 'How it learns',
      intro: 'AI agents that handle returns or bookings often repeat the same mistakes, because nothing carries over from one task to the next. PRAXIS keeps the lesson.',
      blocks: [
        { type: 'steps', items: [
          ['Try', 'Agents attempt practice tasks by calling tools, such as looking up an order.'],
          ['Distill', 'Each attempt, good or bad, is reduced to the order of steps and what went wrong.'],
          ['Clean', 'Emails, order numbers and payment IDs are replaced before anything is saved.'],
          ['Look up', 'On a new task, keyword and similarity search find the five most useful lessons.'],
          ['Act', 'The lessons become a short playbook that the agent reads as it works.'],
        ] },
      ],
    },
    {
      id: 'lesson', title: 'From a conversation to a lesson',
      intro: 'We ran our code on a made-up request. The lesson keeps the steps and drops the private details.',
      blocks: [
        { type: 'compare', items: [
          ['What the customer said', 'Hi, my email is maya@example.com. I’d like to exchange the keyboard in order #W1234567 for a quieter one, paid with credit_card_5550123.'],
          ['What the agent remembers', 'Request\nHi, my email is <EMAIL>. I’d like to exchange the keyboard in order <ORDER_ID> for a quieter one, paid with <PAYMENT_ID>.\n\nSteps that worked\n1. find_user_id_by_email\n2. get_order_details\n3. get_product_details\n4. exchange_delivered_order_items'],
        ] },
      ],
    },
    {
      id: 'safety', title: 'Keeping it safe and fair',
      blocks: [
        { type: 'columns', items: [
          ['Think before changing anything', 'Looking something up is free. Before a cancellation, refund or booking, the model checks that the facts and the customer’s request support it.', 'Write-action check'],
          ['Learn from failures too', 'Failed attempts are saved as things to avoid, so the agent sees the trap as well as the right path.', 'Lesson memory'],
          ['Keep test tasks out', 'The current version learns only from practice tasks. Anything marked as a test task is blocked from memory.', 'Train and test split'],
        ] },
      ],
    },
    {
      id: 'results', title: 'Did it help?',
      intro: 'A little. PRAXIS came out ahead on all three benchmarks, but the gap to the next best agent, ReAct, was only 1.5 to 4 points.',
      blocks: [
        { type: 'pairs', digits: 1, rowHead: 'Benchmark', series: ['ReAct', 'PRAXIS'], caption: 'Tasks completed successfully (%)', rows: [
          ['Online shopping (τ-bench retail)', 28.5, 30], ['Airline bookings (τ-bench airline)', 19, 23], ['Function calling (BFCL V4)', 54, 58],
        ] },
        { type: 'note', text: 'Scores are from our May 2026 final presentation. An agent with no added prompting scored 20%, 13% and 48%. These runs came before we separated practice and test tasks for the airline and function-calling benchmarks, and PRAXIS could save lessons from airline test tasks. Those gains need a re-run to confirm.' },
      ],
    },
    {
      id: 'learned', title: 'What we took away',
      blocks: [
        { type: 'columns', items: [
          ['Memory is not a cure-all', 'Even the best agent failed most of the customer-service tasks. A 14-billion-parameter model still struggles with long, rule-heavy requests.'],
          ['Too much caution also fails', 'An early safety check blocked valid changes. We relaxed it to stop only clear rule breaks or missing evidence.'],
          ['Evaluation needs its own design', 'A system that remembers can quietly learn the test, so we built the split into the pipeline after presenting.'],
        ] },
      ],
    },
    {
      id: 'my-part', title: 'My part',
      intro: 'PRAXIS was a team project. My work focused on procedural memory for tool-calling agents.',
      blocks: [
        { type: 'columns', items: [
          ['Memory cards', 'Turned successful and failed attempts into structured cards that capture useful action sequences, failure patterns and verification rules.', 'Trajectory distillation'],
          ['Hybrid retrieval', 'Brought the most relevant memories back into the agent’s context on later tasks, without fine-tuning the model.', 'BM25, TF-IDF'],
          ['Safety and evaluation', 'Worked on the check before higher-risk actions, and compared PRAXIS with baseline agents using the same model and tools.', 'τ-bench retail and airline, BFCL V4'],
        ] },
        { type: 'source' },
      ],
    },
  ],
};
