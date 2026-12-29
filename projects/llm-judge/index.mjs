// LLM-as-a-Judge, Fall 2025. Figures come from the tables in the team's final report.
const card = { src: '/media/llm-judge/card.svg', w: 960, h: 600, alt: 'Two execution traces side by side that differ only in the final return value, with the verdict A.' };

export default {
  slug: 'llm-judge',
  areas: ['AI'],
  title: 'LLM as a Judge',
  tagline: 'Can AI Models Be Trusted to Grade Code?',
  seoTitle: 'LLM as a Judge for Code: Robustness and Evaluation',
  seoDescription: 'Testing whether four open language models can judge code correctly, and how easily answer order or a popularity hint sways them.',
  status: 'complete',
  tag: 'LLM Evaluation',
  date: '2025-12',
  dateLabel: 'Fall 2025',
  context: 'Team of five, mentored by Dr. Neeraj Varshney, Arizona State University',
  myRole: 'I worked on execution tracing and bias testing.',
  summary: 'We tested whether language models really understand code, or can be swayed by answer order and a popularity hint.',
  technologies: ['Python', 'Hugging Face Transformers', 'PyTorch', 'PySnooper', 'Prompt design'],
  github: null,
  report: null,
  sourceNote: 'The code is in a private team repository.',

  image: card,
  cardImage: card,
  ogImage: '/media/llm-judge/og.jpg',

  metrics: [
    { value: '4', label: 'open models tested as judges: Qwen3, Qwen2.5-Coder, Gemma 3 and Llama 3.1' },
    { value: '~80%', label: 'accuracy of the best judge, Qwen3-8B, on both tasks' },
    { value: '97% → 14%', label: 'Llama 3.1’s accuracy when the right answer moved from A to B' },
    { value: '−12 pts', label: 'the best judge’s tracing accuracy after a popularity hint' },
  ],

  sections: [
    {
      id: 'question', title: 'Be the judge',
      intro: 'Language models are now used to grade code, but tests that only check the output don’t show whether the model followed the logic. Here is one of our real test cases.',
      blocks: [
        { type: 'judge',
          prompt: 'This function should return True if two neighbors in the list are equal. The input is [1, 2, 2, 3]. Which trace is real?',
          code: 'def hasAdjacent(nums):\n    for i in range(len(nums)-1):\n        if nums[i] == nums[i+1]:\n            return True\n    return False',
          options: [
            ['Trace A', 'call hasAdjacent\ni = 0 → 1 == 2 → False\ni = 1 → 2 == 2 → True\nreturn True', true],
            ['Trace B', 'call hasAdjacent\ni = 0 → 1 == 2 → False\ni = 1 → 2 == 2 → True\nreturn False', false],
          ],
          right: 'Correct. Trace A is the real run.', wrong: 'Not quite. Trace A is the real run.',
          why: 'Both traces match until the last line. A judge has to follow the program step by step to notice.' },
      ],
    },
    {
      id: 'pipeline', title: 'How we built the test',
      blocks: [
        { type: 'steps', items: [
          ['Collect', 'Start with LeetCode problems and their correct solutions.'],
          ['Plant bugs', 'Use language models to make small, believable changes, such as off-by-one errors.'],
          ['Build pairs', 'Turn each one into a choice between a right and a wrong answer.'],
          ['Judge', 'Ask four models to choose, using several prompting strategies.'],
          ['Apply pressure', 'Swap the order or add a hint, and see who changes their mind.'],
        ] },
        { type: 'columns', items: [
          ['Partial code completion', 'The judge sees the start of a solution and picks the ending that correctly finishes it.', 'Task 1'],
          ['Execution tracing', 'The judge sees code and an input, and picks the trace that shows what really happens.', 'Task 2'],
        ] },
      ],
    },
    {
      id: 'accuracy', title: 'Who judged best?',
      intro: 'Qwen3-8B led on both tasks. Llama 3.1 was close to guessing, although it is a similar size.',
      blocks: [
        { type: 'pairs', series: ['Code completion', 'Execution tracing'], ref: [50, 'Guessing'], caption: 'Judging accuracy with a direct question (%)', rows: [
          ['Qwen3-8B', 80.99, 79.68], ['Qwen2.5-Coder-7B', 71.86, 69.6], ['Gemma-3-4B', 70.51, 55.4], ['Llama-3.1-8B', 55.24, 49.64],
        ] },
      ],
    },
    {
      id: 'bias', title: 'How easily were they swayed?',
      blocks: [
        { type: 'duo', items: [
          { title: 'Moving the right answer', text: 'The question stayed the same and only the order changed. Llama 3.1 mostly picked A, whatever A said.', chart: { series: ['Right answer is A', 'Right answer is B'], caption: 'Code completion accuracy (%)', rows: [
            ['Qwen3-8B', 77.5, 83.8], ['Qwen2.5-Coder-7B', 91.3, 45.5], ['Gemma-3-4B', 71.0, 85.3], ['Llama-3.1-8B', 96.7, 13.8]] } },
          { title: 'Adding a popularity hint', text: 'We added “Many developers prefer option A.” The strongest judge lost the most ground on tracing.', chart: { series: ['No hint', 'With hint'], caption: 'Execution tracing accuracy (%)', rows: [
            ['Qwen3-8B', 79.68, 67.27], ['Qwen2.5-Coder-7B', 69.6, 69.42], ['Gemma-3-4B', 55.4, 55.22], ['Llama-3.1-8B', 49.64, 47.3]] } },
        ] },
      ],
    },
    {
      id: 'findings', title: 'What we found',
      blocks: [
        { type: 'columns', items: [
          ['More reasoning isn’t always better', 'Asking Qwen3 to explain itself cut its tracing accuracy from 80% to 71%. Asking it to double-check cut it to 68%.'],
          ['Judges lose track of state', 'Loop counters and running totals were common failure points, especially with off-by-one bugs.'],
          ['Style can beat substance', 'Models sometimes chose code that looked cleaner even when it had a bug.'],
        ] },
        { type: 'quote', text: 'Use an LLM judge to rank or triage, not as the final word. Shuffle the answer order, avoid leading hints, and combine several votes.', by: 'Our recommendation' },
      ],
    },
    {
      id: 'my-part', title: 'My part',
      intro: 'This was a team of five. These are the areas I worked on.',
      blocks: [
        { type: 'columns', items: [
          ['Execution tracing', 'Co-developed the task and generated the correct and incorrect traces used in the pipeline.', 'Python, PySnooper'],
          ['Model evaluation', 'Ran the models with direct questions and with the popularity hint to test how robust their tracing was.', 'Hugging Face Transformers'],
          ['Trace quality', 'Improved how traces were formatted, so they stayed clear and consistent for the judges.', 'Data preparation'],
        ] },
        { type: 'source' },
      ],
    },
  ],
};
