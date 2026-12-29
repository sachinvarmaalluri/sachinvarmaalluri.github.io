// Everything on the homepage that is about Sachin. Edit text and photos here.
const icon = (d) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export default {
  // Your photo beside the greeting. Save a new one in public/media/ (square works best) and change these paths.
  hero: { src: '/media/me-756.webp', w: 756, h: 756, alt: 'Portrait of Sachin Varma Alluri, smiling, in a dark suit and navy tie.' },
  ogImage: '/media/me-og.jpg', // picture shown when the homepage link is shared
  greeting: 'Hi, I’m Sachin Varma Alluri',
  typedLead: 'I work on',
  typed: ['LLM Agents', 'Robot Learning', 'Computer Vision', 'Robotic Manipulation', 'LLM Evaluation'],
  intro: 'I’m a master’s student in Robotics and Autonomous Systems at Arizona State University, concentrating in Artificial Intelligence. I build AI agents that reason and use tools, and robots that see, learn and move.',

  education: [
    { image: { src: '/media/asu-sticker.webp', w: 600, h: 300, alt: 'Arizona State University sticker on GoBot’s hood' },
      title: 'Arizona State University', text: 'M.S. in Robotics and Autonomous Systems, concentration in Artificial Intelligence', note: 'Aug 2025 – May 2027 (expected)' },
    { icon: icon('<path d="M4 18l20-9 20 9-20 9z"/><path d="M12 22v11c4 4 20 4 24 0V22M44 18v12"/>'),
      title: 'SRM Institute of Science and Technology', text: 'B.Tech. in Computer Science, with AI and Machine Learning', note: 'Sep 2021 – May 2025' },
  ],
  interests: ['AI agents', 'Large language models', 'Robot learning', 'Computer vision', 'Embodied AI', 'Reinforcement learning', 'Robotic manipulation', 'Autonomous systems'],

  // From the resume
  skills: [
    { icon: icon('<path d="M10 8h28a4 4 0 014 4v18a4 4 0 01-4 4H24l-10 8v-8h-4a4 4 0 01-4-4V12a4 4 0 014-4z"/><path d="M15 17h18M15 25h11"/>'), title: 'Language Models & Agents', text: 'LLM agents, tool calling, retrieval, LLM evaluation, Gemini API, Hugging Face' },
    { icon: icon('<circle cx="10" cy="14" r="4"/><circle cx="10" cy="34" r="4"/><circle cx="25" cy="24" r="4"/><circle cx="40" cy="24" r="4"/><path d="M13.500 16l8 5.500M13.500 32l8-5.500M29 24h7"/>'), title: 'Machine Learning', text: 'PyTorch, scikit-learn, behavioral cloning, model-based RL' },
    { icon: icon('<rect x="6" y="10" width="36" height="28" rx="3"/><path d="M14 20v-4h4M30 16h4v4M34 28v4h-4M18 32h-4v-4"/><circle cx="24" cy="24" r="4"/>'), title: 'Computer Vision', text: 'YOLOv8, OpenCV, DeepFace, camera calibration' },
    { icon: icon('<path d="M8 42h18M14 42V30l14-14 10 6"/><circle cx="14" cy="28" r="4"/><circle cx="28" cy="14" r="4"/><path d="M38 22l5-3M38 22l3 6"/>'), title: 'Planning & Manipulation', text: 'A*, BFS, kinematics, predictive control' },
    { icon: icon('<rect x="13" y="13" width="22" height="22" rx="2"/><rect x="20" y="20" width="8" height="8"/><path d="M19 13V6M29 13V6M19 42v-7M29 42v-7M13 19H6M13 29H6M42 19h-7M42 29h-7"/>'), title: 'Robot Platforms', text: 'ROS 2, Nav2, Gazebo, Raspberry Pi 5, Dobot arm' },
    { icon: icon('<path d="M17 14L7 24l10 10M31 14l10 10-10 10M27 9l-6 30"/>'), title: 'Programming', text: 'Python, C/C++, MATLAB, SQL, Linux, Docker' },
  ],
  contact: 'Let’s talk about AI, robotics, or where the two meet.',
};
