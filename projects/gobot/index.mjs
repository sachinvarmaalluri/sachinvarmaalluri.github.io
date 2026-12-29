// GoBot case study. All figures come from the final project report (May 2026).
import { readFileSync } from 'node:fs';
const svg = readFileSync(new URL('./architecture.svg', import.meta.url), 'utf8');
const m = (f) => `/media/gobot/${f}`;

const camera = {
  src: m('camera-view-1296.webp'), small: m('camera-view-720.webp'), w: 1296, h: 972,
  alt: 'View from the robot’s camera with a 3 by 5 grid drawn over it. A green box surrounds a standing person, labelled body 0.94, and a cyan circle marks the face.',
};
const bench = {
  src: m('bench-1024.webp'), w: 1024, h: 576,
  alt: 'Two people at a desk during a data-collection session, with the live detection view on a laptop and a monitor.',
};
const latency = [['HTTP, before', 200, '200 ms'], ['UDP, after', 5, '<5 ms']];

export default {
  slug: 'gobot',
  areas: ['AI', 'Robotics'],
  title: 'GoBot',
  tagline: 'Autonomous Human‑Following Robot',
  seoTitle: 'GoBot — Autonomous Human-Following Robot',
  seoDescription:
    'A real-world robotics project combining computer vision, behavioral cloning, autonomous navigation, and real-time hardware integration.',
  status: 'complete',
  tag: 'Mobile Robotics',
  date: '2026-05',
  dateLabel: 'May 2026',
  context: 'Team project, Arizona State University',
  myRole: 'I worked on perception, learning and data, and hardware and voice.',
  summary: 'A robot that finds a person, follows them, and gets around whatever is in the way.',
  awardShort: '1st place, CSE-598 Showcase',
  award: '1st place, CSE-598 Advances in Robot Learning Final Showcase',
  technologies: ['Python', 'PyTorch', 'YOLOv8', 'DeepFace / FaceNet', 'Raspberry Pi 5', 'UDP', 'WebSocket'],

  // Set these to a URL when ready; the page adds the link by itself.
  github: null,
  report: null,

  image: {
    src: m('three-quarter-1200.webp'), small: m('three-quarter-640.webp'), w: 1200, h: 1300,
    alt: 'GoBot on carpet: a small four-wheeled robot with a silver camera gimbal at the front and a hand-built orange, black and red shell.',
  },
  // Large photo on the homepage
  homeImage: {
    src: m('front-1140.webp'), small: m('front-640.webp'), w: 1140, h: 1380,
    alt: 'GoBot seen from the front, with its camera, sensors and lit electronics facing the viewer.',
  },
  cardImage: {
    src: m('side-1500.webp'), small: m('side-750.webp'), w: 1500, h: 1000,
    alt: 'Side view of GoBot, showing the camera gimbal, wiring and Raspberry Pi under its hand-built shell.',
  },
  ogImage: m('og.jpg'),

  metrics: [
    { value: '12,352', label: 'frames of robot behavior logged' },
    { value: '4.1%', label: 'speed error (MAE), learned following' },
    { value: '5.7%', label: 'steering error (MAE), same network' },
    { value: '40×', label: 'lower command latency, from a team redesign' },
  ],

  // Overview cards at the top of the project page
  cards: [
    { tag: 'Perception', title: 'Seeing and tracking a person', href: '#perception',
      media: { video: m('loop-detect.mp4'), poster: m('loop-detect.webp'), w: 540, h: 540, alt: 'Laptop screen showing live person detection' },
      text: 'Body and face detection feed a 3 × 5 grid that tells the robot where the person is and how close. An optional mode follows only an enrolled face.', tech: ['YOLOv8', 'OpenCV', 'FaceNet'] },
    { tag: 'Robot Learning', title: 'Learning to drive from its own logs', href: '#learning',
      media: { src: m('bench-1024.webp'), w: 1024, h: 576, alt: 'Two people running a data-collection session at a desk with the live detection view' },
      text: '12,352 logged frames of robot behavior, and two small networks trained by behavioral cloning. In live tests the learned driving felt smoother than the original rules.', tech: ['Behavioral cloning', 'CNN + MLP', 'CUDA'] },
    { tag: 'Autonomy', title: 'Following, avoiding and staying safe', href: '#autonomy',
      media: { video: m('loop-cross.mp4'), poster: m('loop-cross.webp'), w: 960, h: 540, alt: 'GoBot crossing a parking lot behind a walking person' },
      text: 'Nine behaviors run in priority order, with cliff and obstacle stops ahead of following. A team redesign cut command latency from 200 ms to under 5 ms.', tech: ['UDP', 'WebSocket', 'Real-time control'] },
    { tag: 'Hardware', title: 'Making it all work on a real robot', href: '#hardware',
      media: { src: m('gimbal-550.webp'), w: 550, h: 560, alt: 'Close-up of GoBot’s camera gimbal and front sensors' },
      text: 'Camera gimbal, ultrasonic and grayscale sensors, power limits and voice, all brought up on a PiCar-X with a hand-built shell.', tech: ['Raspberry Pi 5', 'PiCar-X', 'Sensors'] },
  ],

  sections: [
    {
      id: 'media', title: 'Highlights',
      blocks: [
        { type: 'video', src: m('highlight.mp4'), poster: m('highlight-poster.webp'), w: 1280, h: 720,
          label: 'GoBot highlight video',
          caption: '30 seconds, real speed, no sound. Outdoor clips show an earlier build with a cable attached.' },
      ],
    },
    {
      id: 'architecture', title: 'How it fits together',
      intro: 'The robot senses and moves. A laptop GPU does the thinking. Video, sensor data and motor commands each get their own channel.',
      blocks: [
        { type: 'diagram', svg,
          steps: [
            ['Robot', 'Camera and sensors', 'Video at 10 fps, sensor readings every 150 ms.'],
            ['Laptop', 'Perception', 'YOLOv8s finds the body and the face.'],
            ['Laptop', 'Spatial state', 'Grid position, box size and confidence.'],
            ['Laptop', 'Following policy', 'Rules by default, learned networks on a keypress.'],
            ['Laptop', 'Priority controller', 'Nine behaviors in order, cliff stop first.'],
            ['Robot', 'Motion', 'UDP commands in under 5 ms. Motors stop after 0.7 s of silence.'],
          ] },
      ],
    },
    {
      id: 'perception', title: 'What the robot sees',
      blocks: [
        { type: 'split', image: camera, caption: 'Live view: detected body, face marker and active grid zone.',
          points: [
            ['Body and face', 'The body model runs on every frame and drives following. The face model tilts the camera.'],
            ['15 zones, not raw pixels', 'A 3 × 5 grid says where the person is. Box size says how close.'],
            ['Knows its owner', 'An optional mode follows only an enrolled face, matched with FaceNet at 0.6 cosine similarity.'],
          ] },
      ],
    },
    {
      id: 'learning', title: 'Learning from its own driving',
      intro: 'Behavioral cloning: record a controller that works, then train a network to make the same choices. In live tests, the network drove more smoothly than the rules it copied.',
      blocks: [
        { type: 'networks', items: [
          { title: 'Following', inputs: [
              ['24 numbers', 'Grid zone, box size, camera angle', 'MLP'],
              ['64 × 64 image', 'Crop of the person', 'CNN']],
            output: 'Speed and steering', big: '4.1% / 5.7%', facts: 'speed and steering error, 1,326 training frames' },
          { title: 'Obstacle avoidance', inputs: [
              ['19 numbers', 'Grid zone, distance ahead, recent turning', 'MLP']],
            output: 'Which way to steer', big: '21.3%', facts: 'steering error, 1,743 training frames. Left or right matters more than the exact angle.' },
        ] },
        { type: 'note', text: 'Errors are mean absolute error against the rule-based controller, as a share of full range. They measure imitation, not following accuracy.' },
      ],
    },
    {
      id: 'autonomy', title: 'Safety comes before following',
      intro: 'On every frame, the controller checks nine behaviors in order. The first match wins.',
      blocks: [
        { type: 'priority', legend: [['stop', 'Safety stop'], ['voice', 'Voice'], ['move', 'Autonomous motion']], items: [
          ['stop', 'Cliff stop', 'Table edge below'],
          ['voice', 'Voice movement', '“Move forward”'],
          ['voice', 'Standby', 'Waiting for “follow me”'],
          ['voice', 'Frozen', 'Told to stop'],
          ['stop', 'Hard stop', 'Anything within 20 cm'],
          ['stop', 'Close-range stop', 'Person right in front'],
          ['move', 'Avoid obstacle', 'Back up, steer around'],
          ['move', 'Follow', 'Zone steers, box size sets speed'],
          ['move', 'Search', 'Turn to where they were last seen'],
        ] },
      ],
    },
    {
      id: 'hardware', title: 'The hardware',
      blocks: [
        { type: 'annotated', src: m('front-1140.webp'), small: m('front-640.webp'), w: 1140, h: 1380,
          alt: 'Front view of GoBot with four numbered markers on the camera, ultrasonic sensor, grayscale module and electronics.',
          points: [
            [61.5, 62, 'Camera on a two-axis gimbal', 'Pans and tilts up to 60° to keep the person in frame.'],
            [59.6, 83.3, 'Ultrasonic sensor', 'Measures the distance ahead.'],
            [64, 91.4, 'Grayscale module', 'Spots a table edge before the wheels reach it.'],
            [65, 37.2, 'Raspberry Pi 5 and Robot HAT V4', 'Streams video and drives the motors, servos and speaker.'],
          ] },
      ],
    },
    {
      id: 'latency', title: 'Cutting the delay',
      intro: 'HTTP opened a new connection for every motor command, so the robot was always reacting late. The team moved commands to UDP.',
      blocks: [{ type: 'bars', rows: latency, caption: 'Time per motor command, drawn to scale' }],
    },
    {
      id: 'challenges', title: 'What broke, and how it was fixed',
      intro: 'Most of the time went into hardware and sensor surprises. Open any row for the full story.',
      blocks: [
        { type: 'challenges', items: [
          { title: 'Training failed from the first epoch', result: 'Traced to one sensor value',
            problem: 'The obstacle network’s loss became NaN immediately.',
            diagnosis: 'The ultrasonic sensor reports 999 when it sees nothing. Scaled, that made the gradients explode.',
            fix: 'Clipped the distances, zeroed the no-reading values and limited the gradient norm to 1.0.' },
          { title: 'A cliff alarm on every startup', result: 'False alarm removed',
            problem: 'The robot reported a cliff each time the program launched.',
            diagnosis: 'Before the first sensor message, all three readings were zero, which looks like a table edge.',
            fix: 'Treated an all-zero reading as “no data yet”. It still stopped at a real table edge in testing.' },
          { title: 'Low obstacles were invisible', result: 'Avoided one in the final demo',
            problem: 'The robot missed chair legs and small boxes.',
            diagnosis: 'Avoidance needed the camera to agree, but the camera tilts up and never sees the floor.',
            fix: 'Let the ultrasonic sensor trigger avoidance alone when the object isn’t the person.' },
          { title: 'There was no microphone', result: 'Voice commands in about 0.8 s',
            problem: 'The voice design assumed a microphone on the robot.',
            diagnosis: 'The Pi listed no recording devices. Robot HAT V4 doesn’t have one.',
            fix: 'Moved listening and the language model to the laptop, and sent replies to the robot’s speaker.' },
          { title: 'The Pi hung under load', result: 'Worked around, not solved',
            problem: 'The Raspberry Pi froze or raised undervoltage warnings, which cost an early test session.',
            diagnosis: 'The battery couldn’t supply the motors, camera and processor together.',
            fix: 'Started every session fully charged. The battery is still the weak point.' },
          { title: 'Crashes with no error message', result: 'Hours to find, one line to fix',
            problem: 'The voice thread crashed the program without a Python traceback.',
            diagnosis: 'A callback given to the ALSA audio library was garbage-collected while still in use.',
            fix: 'Kept a reference to the callback in a module-level variable.' },
        ] },
      ],
    },
    {
      id: 'my-focus', title: 'My part',
      intro: 'GoBot was a team project. These are the areas I worked on. The control logic and the UDP redesign were team work outside my main areas.',
      blocks: [
        { type: 'figure', narrow: true, src: m('team-1600.webp'), small: m('team-800.webp'), w: 1600, h: 1085, alt: 'The five-person GoBot team around a table with the robot, a laptop running live detection and another showing the project page', caption: 'Our team with GoBot and its live detection view.' },
        { type: 'columns', items: [
          ['Perception', 'YOLOv8 body and face detection, the spatial grid, face enrollment and owner matching.', 'YOLOv8s, OpenCV, DeepFace'],
          ['Learning and data', 'Behavior logging, both neural networks and the training fixes.', 'Python, CNN and MLP, CUDA'],
          ['Hardware and voice', 'PiCar-X and Raspberry Pi bring-up, sensors, power and the voice pipeline.', 'Raspberry Pi 5, Ollama, Piper'],
        ] },
        { type: 'quote', text: 'A cloned policy inherits its teacher’s mistakes. Next time I would clean the data harder and record targeted corrections.', by: 'What I would do differently' },
        { type: 'source' },
      ],
    },
  ],
};
