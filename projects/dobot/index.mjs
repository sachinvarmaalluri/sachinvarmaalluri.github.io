// Dobot Magician Lite projects, Fall 2025. Figures come from the RAS 545 reports.
const m = (f) => `/media/dobot/${f}`;
const demo = 'https://www.linkedin.com/posts/sachinvarma17_excited-to-share-my-final-project-for-activity-7402889208820076544-15VX';
const gripperPost = 'https://www.linkedin.com/feed/update/urn:li:activity:7379058061606506496';
const arm = { src: m('arm.webp'), small: m('arm-640.webp'), w: 1095, h: 611, alt: 'A Dobot Magician Lite arm lowering its suction cup onto a yellow block, with red, blue and yellow blocks around it on white paper.' };
const yt = (id, label, image) => ({ id, label, image });
const ttt = yt('qHSrSo94DYE', 'Watch the arm play tic-tac-toe', { src: m('tictactoe.webp'), w: 368, h: 356, alt: 'The Dobot arm reaching for red and blue blocks beside a grid sheet.' });
const maze = yt('swXrhsZlZBA', 'Watch the arm draw the maze solution', { src: m('maze-demo.webp'), w: 768, h: 432, alt: 'The Dobot arm holding its tool over a printed maze.' });
const sort = yt('lHoj1VtMQFk', 'Watch the arm sort cards by type', { src: m('sort.webp'), w: 1024, h: 576, alt: 'Two black trays holding an apple card and a bicycle card, with a banana card waiting under the arm.' });
const pick = yt('NYjnpOGqe0Y', 'Watch the suction cup pick and place', { src: m('pick.webp'), w: 404, h: 720, position: '50% 74%', alt: 'The Dobot arm picking a red block from a pallet with its suction cup.' });

export default {
  slug: 'dobot',
  areas: ['AI', 'Robotics'],
  title: 'Dobot Arm',
  tagline: 'Vision- and Language-Driven Manipulation',
  seoTitle: 'Dobot Arm — Vision- and Language-Driven Manipulation',
  seoDescription: 'A robot arm that follows plain-English commands, plays tic-tac-toe, solves mazes and sorts objects, using vision, planning and calibrated control.',
  status: 'complete',
  tag: 'Manipulation',
  date: '2025-11',
  dateLabel: 'Fall 2025',
  context: 'Course projects, RAS 545 Robotic Systems I',
  summary: 'A desktop robot arm that sees its workspace, decides what to do, and moves real objects.',
  technologies: ['Python', 'OpenCV', 'Gemini API', 'YOLOv8', 'A* planning', 'Dobot Magician Lite'],
  github: null,
  report: null,
  demo: { url: demo, label: 'Watch the demo on LinkedIn' },

  image: arm,
  cardImage: arm,
  ogImage: m('og.jpg'),

  metrics: [
    { value: '~88%', label: 'pick-and-place success when sorting with YOLO' },
    { value: '~92%', label: 'object classification accuracy in the same task' },
    { value: '±2 mm', label: 'average move accuracy playing tic-tac-toe' },
    { value: '2–4 mm', label: 'typical gap between my kinematic model and the arm' },
  ],

  cards: [
    { tag: 'LLM Agent', title: 'From a sentence to a stacked block', href: '#language', media: { src: m('agent-demo.webp'), w: 1120, h: 630, alt: 'The Dobot arm lowering a red block onto another on white paper.' },
      text: 'Type a request in plain English, and an AI agent picks the tools, finds the blocks and moves the arm.', tech: ['Gemini 2.5 Flash', 'Tool calling', 'OpenCV'] },
    { tag: 'Game Playing', title: 'A tic-tac-toe opponent that doesn’t lose', href: '#tictactoe', media: ttt.image,
      text: 'The camera reads the board, Minimax picks the best move, and the arm places its own block. In testing it won or drew every game.', tech: ['Minimax', 'OpenCV', 'Homography'] },
    { tag: 'Path Planning', title: 'Solving a maze from one photo', href: '#maze', media: { src: m('maze-path2.webp'), w: 640, h: 523, alt: 'Camera image of a printed maze with the planned route drawn in red.' },
      text: 'One camera image becomes a grid, A* finds the route, and the arm draws it on the paper.', tech: ['A*', 'BFS', 'Perspective warp'] },
    { tag: 'Object Detection', title: 'Sorting what it sees', href: '#sorting', media: sort.image,
      text: 'YOLOv8 decides whether a card shows food or a vehicle, and the arm drops it in the matching tray.', tech: ['YOLOv8', 'Pick and place', 'Ubuntu'] },
    { tag: 'Manipulation', title: 'Suction cup or gripper?', href: '#pick-and-place', media: pick.image,
      text: 'The same pallet task run with two end effectors, to see where each one works and where it fails.', tech: ['End effectors', 'Motion scripting', 'PyDobot'] },
  ],

  sections: [
    {
      id: 'language', title: 'From a sentence to a stacked block',
      intro: 'In the final project I type a request in plain English, and an AI agent works out which tools to use and moves the arm. Block positions come from the camera, not from a script.',
      blocks: [
        { type: 'video', src: m('agent-demo.mp4'), poster: m('agent-demo.webp'), w: 1120, h: 630, label: 'The arm stacks one red block on another, then places a yellow block beside the stack, after two typed commands.',
          caption: 'Two typed commands: stack one red block on the other, then place a yellow block by the stack. 32 seconds, no sound, with pauses cut.' },
        { type: 'steps', items: [
          ['Look', 'The camera takes a picture. OpenCV finds each block by color and names it, such as red1 or blue2.'],
          ['Ask', 'The agent lists what it found and asks which block to move, and where.'],
          ['Decide', 'Gemini 2.5 Flash reads the request and picks the right tool from a set of 16.'],
          ['Convert', 'A calibrated transform turns the block’s pixel position into robot millimeters.'],
          ['Move', 'The arm travels high, lowers, picks, places and lifts away. Then it waits for the next request.'],
        ] },
        { type: 'compare', items: [
          ['What I type', 'stack red1 on red2'],
          ['What happens next', 'Tool       pick_and_place_block\nPick       red1\nPlace      on top of red2\n\nred2 is at pixel (245, 233)\n        → X 269 mm, Y 41 mm\n\nTravel     100 mm\nPick       −5 mm\nRelease    45 mm'],
        ] },
        { type: 'note', text: 'Block position from the demo, converted with the calibration saved in my code. Heights are in the robot’s own coordinates, where the table is at −45 mm.' },
        { type: 'split', image: { src: m('shadow.webp'), w: 640, h: 480, alt: 'Overhead camera view where a yellow and a green piece are labelled correctly, while blue-tinted shadows on the left are wrongly labelled blue1, blue2 and blue3.' }, caption: 'A useful failure: shadows on the left were labelled as blue blocks.',
          points: [
            ['It asks when unsure', 'The agent is told to ask if a request leaves out which block to move or where to put it.'],
            ['On top or beside', 'It can stack a block or set it in front, behind, left or right of another, with a 10 mm gap.'],
            ['Where it breaks', 'Finding blocks by color alone is quick, but strong shadows can fool it. Stack height is set for two blocks.'],
          ] },
      ],
    },
    {
      id: 'tictactoe', title: 'Playing tic-tac-toe',
      blocks: [
        { type: 'split', video: ttt,
          points: [
            ['Reads the board', 'OpenCV finds the 3 × 3 grid, straightens the view and checks each cell for red or green.'],
            ['Plays the best move', 'Minimax looks through every possible game, in under a second.'],
            ['Notices mistakes', 'A wrong color or a block outside the grid pauses the game until it’s fixed.'],
            ['Celebrates', 'It draws a line in the air when it wins and a “D” for a draw. Each move takes about 6–8 seconds.'],
          ] },
      ],
    },
    {
      id: 'maze', title: 'Solving a maze',
      intro: 'From a single camera image to a line drawn on paper.',
      blocks: [
        { type: 'strip', items: [
          { src: m('maze-capture.webp'), w: 516, h: 401, alt: 'Printed maze with a green and a red marker.', caption: '1. Capture the maze' },
          { src: m('maze-corners.webp'), w: 335, h: 250, alt: 'The same maze with its four corners marked.', caption: '2. Find corners and straighten' },
          { src: m('maze-grid.webp'), w: 565, h: 495, alt: 'The maze divided into cells marked 0 for wall and 1 for free.', caption: '3. Mark walls 0, free space 1' },
          { src: m('maze-path.webp'), w: 456, h: 408, alt: 'The maze with a red route joining the two markers.', caption: '4. Plan the route with A*' },
        ] },
        { type: 'split', video: maze,
          points: [
            ['Two transforms', 'One maps the route back onto the original photo. The other maps it into robot millimeters.'],
            ['Recovers from bad input', 'If A* finds no route, the wall threshold is relaxed and it tries again, with BFS as a last resort.'],
            ['Safe to test', 'A dry-run mode prints every move without touching the hardware.'],
          ] },
      ],
    },
    {
      id: 'sorting', title: 'Sorting with YOLO',
      blocks: [
        { type: 'split', video: sort,
          points: [
            ['Checks several frames', 'It averages detection confidence over several frames, and only acts above 85%.'],
            ['One loop', 'Look, pick, drop in the food or vehicle tray, go home. About 10–15 seconds per item.'],
            ['What limited it', 'Poor light, glare and partly hidden cards caused most of the detection errors.'],
          ] },
      ],
    },
    {
      id: 'pick-and-place', title: 'Suction cup or gripper?',
      intro: 'I ran the same block-moving program with both tools.',
      blocks: [
        { type: 'watch', items: [
          { title: 'Suction cup', video: pick, text: 'Faster and simple to trigger. Reliable on flat, smooth, light objects, but it lost its hold on uneven or curved ones.' },
          { title: 'Gripper', clip: { src: m('gripper.mp4'), poster: m('gripper.webp'), w: 540, h: 720, url: gripperPost, alt: 'The Dobot arm moving red and green blocks between two trays with a three-finger gripper.' }, text: 'Slower and fussier about height, but it holds irregular and heavier objects. Shown at 1.5× speed.' },
        ] },
        { type: 'note', text: 'Timing matters: switch suction on too early or too late and the block is missed, dropped or dragged.' },
      ],
    },
    {
      id: 'foundations', title: 'What makes it accurate',
      blocks: [
        { type: 'columns', items: [
          ['Kinematics', 'I derived the arm’s forward and inverse kinematics in MATLAB and checked them on the real robot. Most positions agreed within 2–4 mm.', 'MATLAB, FK / IK'],
          ['Calibration', 'Known points in the camera image are matched to measured robot positions. Small errors here became visible drift at the tool.', 'Homography, affine transform'],
          ['Motion safety', 'Every move travels at a safe height and only descends over its target.', 'PyDobot'],
        ] },
      ],
    },
    {
      id: 'dobot-challenges', title: 'What broke, and how it was fixed',
      blocks: [
        { type: 'challenges', items: [
          { title: 'Blocks were released in mid-air', result: 'Reliable two-block stacks',
            problem: 'One fixed release height is wrong for a stack: the block drops, or the arm hits the one below.',
            diagnosis: 'The release height has to include the block already in place.',
            fix: 'Measured the table height and block size, then released at two block heights plus 10 mm of clearance.' },
          { title: 'The planner found no route', result: 'Recovered in many cases',
            problem: 'Some mazes that clearly had a solution came back as unsolvable.',
            diagnosis: 'A strict wall threshold marked open passages as blocked.',
            fix: 'Relaxed the threshold step by step and searched again, then fell back to BFS.' },
          { title: 'Colors changed with the light', result: 'Steady in constant lighting',
            problem: 'Red and green blocks were missed when the room got brighter or darker.',
            diagnosis: 'The HSV color ranges were tuned for one lighting level.',
            fix: 'Widened the red range for bright light and the green range for low light.' },
        ] },
        { type: 'quote', text: 'A language model needs to be grounded in the physical world. Clear tools and good calibration matter as much as the model.', by: 'What I took away' },
        { type: 'source' },
      ],
    },
  ],
};
