export interface Project {
  slug: string;
  title: string;
  meta: string;
  briefDescription: string;
  description: string;
  tags: string[];
  imageLabel: string;
  link?: string;
  linkLabel?: string;
}

export const projects: Project[] = [
  {
    slug: 'pointnet-fpga',
    title: 'Quantized PointNet on FPGA',
    meta: 'Final-year dissertation · 2,663 FPS on a Xilinx Zynq SoC',
    briefDescription: 'Quantized PointNet compiled to an FPGA, running 2.6× an RTX 4060 laptop GPU.',
    description:
      "End-to-end PyTorch-to-FPGA pipeline for 3D point-cloud classification: mixed-precision (2–4 bit) quantization-aware training in Brevitas, FINN+ compilation, and layer-wise sensitivity analysis to allocate bit-widths by architecture. 2,663 FPS, 2.6× an RTX 4060 laptop GPU, at 85.76% ModelNet40 accuracy, and 15.8× lower latency than the closest FPGA PointNet work on a quarter of the LUT capacity.",
    tags: ['PyTorch', 'Brevitas', 'FINN+', 'Xilinx Vivado', 'ONNX'],
    imageLabel: 'PointNet FPGA image',
    link: 'https://youtu.be/5Own-hXaI94',
    linkLabel: 'Watch demo',
  },
  {
    slug: 'whisperwolf',
    title: 'WhisperWolf',
    meta: 'Multi-agent LLM benchmark · paper submitted, IEEE CoG 2026',
    briefDescription: 'Five local LLMs benchmarked in a voice-enabled game of Werewolf.',
    description:
      'A voice-enabled Werewolf benchmark pitting five locally-hosted LLMs against each other on deception and strategic reasoning: a five-layer prompt architecture, faster-whisper STT, and a Monte Carlo evaluation framework across 450 games with Wilson-score confidence intervals. LLaMA 3.2 3B won most often (57% overall, 76% as werewolf), beating both 7B models in the lineup.',
    tags: ['Multi-agent', 'Local LLMs', 'faster-whisper', 'PyQt6'],
    imageLabel: 'WhisperWolf image',
  },
  {
    slug: 'future-home',
    title: '2030 Future Home',
    meta: 'Team project · First-Class grade',
    briefDescription: 'A smart energy management web app with live carbon tracking.',
    description:
      'Led end-to-end development of a smart energy management web app: real-time device automation, live carbon-footprint tracking, and role-based auth over Node, Express, and MariaDB. Hardened the stack against SQL injection with input sanitization and strict validation on every endpoint, then demoed it live over an ngrok tunnel.',
    tags: ['Node', 'Express', 'MariaDB', 'Security'],
    imageLabel: '2030 Future Home image',
  },
  {
    slug: 'genre-classification',
    title: 'Multi-modal Genre Classification',
    meta: 'Coursework · classical ML vs. deep learning',
    briefDescription: 'Metadata beat an album-art CNN by 13–23% at genre classification.',
    description:
      'Compared classical ML and deep learning for genre classification across 10,000 Last.fm songs and 10 genres. Led preprocessing: fixing a 5:1 class imbalance, then engineering 30+ HSV/LAB and Hough-transform image features from album art. Set a CNN over album art (46% accuracy) against an MLP over TF-IDF + TruncatedSVD metadata (59% accuracy, 60% F1). Metadata beat image-only models by 13–23%, showing text features discriminate genre better than album art alone.',
    tags: ['CNN', 'MLP', 'TF-IDF', 'Feature Engineering'],
    imageLabel: 'Genre classification image',
  },
  {
    slug: 'phototaxis-robot',
    title: 'Phototaxis Robotic Controller',
    meta: 'Individual project · Webots simulation',
    briefDescription: 'A Braitenberg-style e-puck controller with 100% obstacle avoidance.',
    description:
      'Subsumption architecture for an e-puck robot processing 19 sensor inputs per control cycle across three prioritized behaviours: obstacle avoidance, phototaxis, and wander. A Braitenberg-style weighted sensor fusion with directional weighting (1.5× front, 0.5× rear) drove smooth differential-drive steering: 100% obstacle avoidance, 1.5–2.5m light detection range, under 3 seconds to react to a repositioned light.',
    tags: ['Python', 'Webots', 'Robotics', 'Sensor Fusion'],
    imageLabel: 'Phototaxis robot image',
  },
  {
    slug: 'job-scheduler',
    title: 'Multi-Threaded Job Scheduler',
    meta: 'Individual project · First-Class grade',
    briefDescription: 'A thread-safe Java scheduler passing 100% of 20+ concurrency tests.',
    description:
      'Thread-safe job coordination engine in Java using explicit lock-based synchronization (ReentrantLock, Condition) for precise condition signalling and fine-grained mutual exclusion without synchronized, signalAll(), or busy-waiting. FIFO queuing plus reverse-ID compute server prioritization via a priority queue, passing 100% of 20+ concurrency test cases.',
    tags: ['Java', 'Concurrency', 'Multithreading'],
    imageLabel: 'Job scheduler image',
  },
  {
    slug: 'unity-ml-agents',
    title: 'ML-Agents in Unity',
    meta: 'Independent project · reinforcement learning',
    briefDescription: 'Reinforcement learning agents trained to 100% navigation accuracy.',
    description:
      'Trained agents with Unity ML-Agents in C# using PPO, running 60 agents per batch over 45-minute sessions on a 3×3 grid with a custom reward system. Reached 100% accuracy in autonomous navigation after hyperparameter tuning, backed by TensorFlow/PyTorch training with RNN and fully-connected policy layers.',
    tags: ['Unity', 'C#', 'PPO', 'Reinforcement Learning'],
    imageLabel: 'Unity ML-Agents image',
  },
  {
    slug: 'voice-automation',
    title: 'Voice Automation with the OpenAI API',
    meta: 'Independent project · speech-to-action pipeline',
    briefDescription: 'An early voice-to-action pipeline over the OpenAI API.',
    description:
      'A voice automation system in Python: a custom NLP pipeline transcribes and parses speech, then executes real actions through Speech Recognition, pyttsx3, and pywhatkit, an early pass at the same real-time voice-pipeline problem the later work builds on.',
    tags: ['Python', 'OpenAI API', 'NLP', 'Speech Recognition'],
    imageLabel: 'Voice automation image',
  },
  {
    slug: 'data-visualization',
    title: 'EAP Insights',
    meta: 'Group project (lead) · F20DV Data Visualisation & Analytics',
    briefDescription: 'An interactive choropleth exploring two decades of growth across 36 East Asia & Pacific countries.',
    description:
      'Led a four-person team building a data-story site tracking economic, demographic, and social change across 36 East Asia & Pacific countries from 2005 to 2023. Built the Python data-cleaning pipeline that reconciled 12 World Bank indicators into one dataset the whole team could build charts from, then designed the interactive choropleth: an indicator dropdown, a play/pause year slider, zoom and pan, and a dynamic panel ranking the top and bottom three countries. Traced a bug that greyed out every country back to a TopoJSON-to-World-Bank code mismatch (ISO numeric vs. alpha-3) and fixed it with a lookup table, then replaced a shrinking clip-path with D3’s translateExtent so panning stayed correct at any zoom level. Also shaped the site’s overall story structure and layout.',
    tags: ['D3.js', 'Python', 'Tableau', 'TopoJSON'],
    imageLabel: 'EAP Insights image',
  },
];
