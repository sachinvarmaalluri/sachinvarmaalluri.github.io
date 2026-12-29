// Multi-robot navigation, Fall 2025.
const m = (f) => `/media/multi-robot/${f}`;
const fleet = { src: m('fleet.webp'), w: 1060, h: 650, alt: 'A fleet of small TurtleBot3 robots spread across a walled arena in the Gazebo simulator.' };

export default {
  slug: 'multi-robot',
  areas: ['Robotics'],
  title: 'Multi-Robot Navigation',
  tagline: 'Safe Control Design and ROS 2 Simulation',
  seoTitle: 'Multi-Robot Navigation — Safe Control Design and ROS 2 Simulation',
  seoDescription: 'Designing a controller that keeps many robots apart while they reach their goals, with Python experiments and a 25-robot fleet in ROS 2 and Gazebo.',
  status: 'complete',
  tag: 'Multi-Robot Systems',
  date: '2025-12',
  dateLabel: 'Fall 2025',
  context: 'Team of three, Arizona State University',
  myRole: 'I worked on the stability analysis, the distance-based safety conditions and the ROS 2 setup.',
  summary: 'How do many robots share a space without getting in each other’s way? We worked out the control theory and tested the problem in simulation.',
  technologies: ['ROS 2 Humble', 'Gazebo', 'Nav2', 'Python', 'Control theory'],
  github: null,
  report: null,

  image: fleet,
  cardImage: fleet,
  ogImage: m('og.jpg'),

  metrics: [
    { value: '25', label: 'TurtleBot3 robots launched together in Gazebo' },
    { value: '10', label: 'robots in the Python experiment, all sent to one target' },
    { value: '0.25 vs 0.5', label: 'closest spacing against the target, using simple repulsion' },
    { value: '2', label: 'properties the controller is designed for: safety and reaching the goal' },
  ],

  sections: [
    {
      id: 'problem', title: 'The problem',
      intro: 'In a warehouse, every robot has somewhere to be. Sending each one straight to its goal is easy. Keeping them apart on the way is the hard part.',
      blocks: [
        { type: 'columns', items: [
          ['Reach the goal', 'Each robot should keep making progress and settle at its target.'],
          ['Keep a distance', 'Every pair of robots should stay at least a set distance apart, the whole time.'],
          ['Don’t overreact', 'The safety rule should change a robot’s plan only when it has to.'],
        ] },
      ],
    },
    {
      id: 'experiment', title: 'What simple repulsion can’t promise',
      intro: 'In the Python experiment, ten robots were pulled toward one target and pushed apart when they came within 0.5 units of each other.',
      blocks: [
        { type: 'strip', two: true, items: [
          { src: m('paths.webp'), w: 662, h: 553, alt: 'Paths of ten robots starting at scattered points and gathering around a red target.', caption: 'All ten robots gathered around the target' },
          { src: m('distance.webp'), w: 778, h: 539, alt: 'Smallest distance between robots falling from 0.7 to about 0.25, below the 0.5 line, then settling near 0.29.', caption: 'The closest pair ended up nearer than the 0.5 target' },
        ] },
        { type: 'note', text: 'The smallest gap fell to about 0.25 and settled near 0.29. The pull of the target beat the push between robots. Repulsion encourages spacing, but it doesn’t guarantee it.' },
      ],
    },
    {
      id: 'controller', title: 'Designing a stronger rule',
      intro: 'The team designed a controller that treats safety as a hard limit. At each moment it picks the smallest change to the robot’s plan that still satisfies the rules.',
      blocks: [
        { type: 'steps', items: [
          ['Plan', 'Start from the motion the robot wants in order to reach its goal.'],
          ['Safety', 'A control barrier function sets a hard limit on how close two robots may get.'],
          ['Progress', 'A control Lyapunov function asks the robot to keep closing in on its goal.'],
          ['Optimize', 'A small optimization finds the nearest safe command.'],
          ['Relax', 'If both can’t be met, progress gives way and safety doesn’t.'],
        ] },
        { type: 'columns', items: [
          ['Safety', 'If the barrier condition holds and the robots start apart, the theory says they stay apart.', 'Control barrier functions'],
          ['Stability', 'When no safety limit is active, the distance to the goal keeps shrinking.', 'Control Lyapunov functions'],
          ['Wheeled robots', 'The design extends to robots that can’t move sideways, and to walls and aisles.', 'Exponential barrier functions'],
        ] },
        { type: 'note', text: 'This part is a mathematical design. Building it into the simulations is the next step.' },
      ],
    },
    {
      id: 'fleet', title: 'Launching a fleet in ROS 2',
      intro: 'To work at a larger scale, we launched a 5 × 5 grid of TurtleBot3 robots in one Gazebo arena.',
      blocks: [
        { type: 'strip', two: true, items: [
          { src: m('arena-1.webp'), w: 1348, h: 910, alt: 'The Gazebo arena with robots spread out after 3 minutes 20 seconds.', caption: 'After 3 min 20 s of simulated time' },
          { src: m('arena-2.webp'), w: 1348, h: 910, alt: 'The same arena 44 seconds later, with the robots in new positions.', caption: '44 seconds later' },
        ] },
        { type: 'columns', items: [
          ['One namespace each', 'Every robot has its own topics and transforms, so 25 copies can run without clashing.', 'ROS 2'],
          ['Launched in order', 'Robots are added one at a time, and driving starts only after the last one is in place.', 'Launch files'],
          ['Ready for navigation', 'The same setup can run each robot with its own Nav2 navigation stack.', 'Nav2'],
        ] },
        { type: 'text', html: '<p class="note center">Built on the open-source <a href="https://github.com/arshadlab/turtlebot3_multi_robot">turtlebot3_multi_robot</a> package by Arshad Mehmood. In this run the robots used the standard TurtleBot3 drive program.</p>' },
      ],
    },
    {
      id: 'my-part', title: 'My part',
      intro: 'This was a team of three. These are the areas I worked on.',
      blocks: [
        { type: 'columns', items: [
          ['Stability', 'Helped build the control Lyapunov function, derive the stability condition and explain when robots converge.', 'Control theory'],
          ['Safety conditions', 'Helped set the model’s assumptions and write the safety conditions based on distance between robots.', 'Modeling'],
          ['ROS 2 and Gazebo', 'Helped configure and run the multi-robot setup, including launch files, Nav2 and navigation logs.', 'ROS 2 Humble, Nav2'],
        ] },
      ],
    },
  ],
};
