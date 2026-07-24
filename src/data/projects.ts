import whisperwolfTitle from '../assets/whisperwolf-title.png';
import whisperwolfResultsDev from '../assets/whisperwolf-results-dev.png';
import whisperwolfArchitecture from '../assets/whisperwolf-architecture.png';
import whisperwolfBuilt from '../assets/whisperwolf-built.png';
import futurehomeHeader from '../assets/futurehome-header.png';
import futurehomeDevices from '../assets/futurehome-devices.png';
import futurehomeCharts from '../assets/futurehome-charts.png';
import futurehomeDashboard from '../assets/futurehome-dashboard.png';
import phototaxisSim from '../assets/phototaxis-sim.png';
import phototaxisIssueNotes from '../assets/phototaxis-issue-notes.png';
import phototaxisIssueDiagram from '../assets/phototaxis-issue-diagram.png';
import pointnetHeader from '../assets/pointnet-header.jpg';
import pointnetPipeline from '../assets/pointnet-pipeline.png';
import pointnetSensitivity from '../assets/pointnet-sensitivity.png';
import pointnetResults from '../assets/pointnet-results.png';
import pointnetSketch from '../assets/pointnet-sketch.jpg';
import genreDatasets from '../assets/genre-datasets.png';
import genreEda from '../assets/genre-eda.png';
import genreMlpTraining from '../assets/genre-mlp-training.png';
import genreCnnTraining from '../assets/genre-cnn-training.png';
import genrePipeline from '../assets/genre-pipeline.png';
import dvHeader from '../assets/dv-header.png';
import dvChoropleth from '../assets/dv-choropleth.png';
import dvCleaning from '../assets/dv-cleaning.png';
import dvEdaInsights from '../assets/dv-eda-insights.png';

export interface Project {
  slug: string;
  title: string;
  meta: string;
  briefDescription: string;
  description: string;
  tags: string[];
  imageLabel: string;
  image?: ImageMetadata;
  imageAlt?: string;
  video?: { src: string; poster: string };
  keyFeatures?: string[];
  challenges?: string;
  gallery?: { src: ImageMetadata; alt: string; caption?: string; label?: string; size?: 'full' }[];
  link?: string;
  linkLabel?: string;
  githubLink?: string;
  youtubeId?: string;
  youtubeCaption?: string;
  paperNote?: string;
}

export const projects: Project[] = [
  {
    slug: 'pointnet-fpga',
    title: 'Quantized PointNet on FPGA',
    meta: 'Final-year dissertation · 2,663 FPS on a Xilinx Zynq SoC',
    briefDescription: 'Quantized PointNet compiled to an FPGA, running 2.6× an RTX 4060 laptop GPU.',
    description:
      "End-to-end PyTorch-to-FPGA pipeline for 3D point-cloud classification: mixed-precision (2–4 bit) quantization-aware training in Brevitas, FINN+ compilation, and layer-wise sensitivity analysis to allocate bit-widths by architecture. 2,663 FPS, 2.6× an RTX 4060 laptop GPU, at 85.76% ModelNet40 accuracy, and 8.7× shorter latency than the closest architecturally-matched FPGA PointNet work.",
    tags: ['PyTorch', 'Brevitas', 'FINN+', 'Xilinx Vivado', 'ONNX'],
    imageLabel: 'PointNet FPGA image',
    image: pointnetHeader,
    imageAlt: 'The Xilinx ZU3EG FPGA board running the deployed accelerator',
    keyFeatures: [
      'Layer-wise post-training quantization sensitivity probe (18 test-set evaluations) that locates the single precision bottleneck without Hessian analysis or automated search',
      'Mixed-precision allocation: 2-bit weights and activations everywhere, promoted to 4-bit at just the one layer that needs it',
      'End-to-end deployment through Brevitas (QAT) and the FINN+ dataflow compiler onto a Xilinx ZU3EG',
      'Measured, not simulated, on-board performance via hardware cycle counters: 2,663 FPS at 1.25ms, 45.5% LUT utilization, zero DSPs',
    ],
    challenges:
      "Uniform 2-bit quantization was almost unusable, dropping ModelNet40 accuracy from 91.12% (FP32) to 69.59%, a 21.53-point collapse. The fix wasn't more precision everywhere, it was finding exactly where precision mattered. A layer-wise sensitivity sweep, quantizing one layer at a time and recording the accuracy drop, showed the collapse is structural: layers before the network's global max-pooling recover fine after retraining, since pooling absorbs their rounding noise, but the first fully-connected layer after pooling processes the single global feature vector with nothing downstream to correct its errors, and collapses to 56.4% even at 3 bits. Promoting just that one layer to 4 bits, and leaving everything else at 2 bits, recovered 16.17 of the 21.53 lost points, at a marginal cost of 1,304 extra LUTs (1.8% of the device) and zero latency or throughput penalty.",
    gallery: [
      {
        src: pointnetSketch,
        alt: 'Hand-annotated notes adapting PyTorch conv layers to FINN\'s expected NCHW layout',
        label: 'Sketch Design',
        caption: "Working notes on adapting PointNet's conv layers to FINN's expected NCHW layout, kernel size 1",
      },
      {
        src: pointnetPipeline,
        alt: 'Software-to-hardware pipeline: ModelNet40 to PyTorch to Brevitas QNN to ONNX to FINN+ to FPGA',
        label: 'Pipeline',
        caption: 'End-to-end pipeline: data, training, quantization, export, and FPGA build',
      },
      {
        src: pointnetSensitivity,
        alt: 'PTQ sensitivity analysis methodology slide',
        label: 'Method',
        caption: 'The layer-wise sensitivity probe: 6 layers, 3 bit-widths, 18 test cases',
      },
      {
        src: pointnetResults,
        alt: 'Results slide: ModelNet40 accuracy and FPGA vs GPU throughput/latency charts',
        label: 'Results',
        caption: 'Accuracy recovery and measured hardware performance vs. an RTX 4060',
      },
    ],
    githubLink: 'https://github.com/adam-pop/pointnet-fpga-quantization',
    youtubeId: '5Own-hXaI94',
    youtubeCaption: 'Live demo upon deployment of the quantized neural network on FPGA using FINN and Brevitas',
    paperNote: 'To be published on arXiv',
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
    image: whisperwolfTitle,
    imageAlt: 'WhisperWolf title screen',
    video: { src: 'whisperwolf-demo.mp4', poster: 'whisperwolf-poster.jpg' },
    keyFeatures: [
      'Five-layer modular prompt architecture separating fictional framing, rules, personality archetype, secret role, and per-turn game state',
      "Public and whispered private channels, with visibility flags so a whisper only ever appears in the sender's and recipient's own history",
      'Monte Carlo evaluation across 450 games with Wilson-score 95% confidence intervals',
      'A regex-based role-reveal detector distinguishing genuine confessions from legitimate in-character denials',
    ],
    challenges:
      "All five models play the same game at once, so a model's win rate is never fully independent of who else is at the table that round. Rather than run formal hypothesis tests on results with that kind of dependency, they're interpreted descriptively through Wilson-score confidence intervals, which also account for the smaller per-role sample sizes (each model was only assigned the werewolf role 13 to 25 times across the 100 games). The role-reveal filter had a similar problem: telling a genuine confession ('I am the werewolf') apart from a legitimate in-character denial, with no manually labelled data to validate it against.",
    gallery: [
      {
        src: whisperwolfResultsDev,
        alt: 'Early development benchmark run across five LLMs',
        caption: 'An early dev-test benchmark run, superseded by the published 100-game results above',
        size: 'full',
      },
      {
        src: whisperwolfArchitecture,
        alt: 'System architecture diagram: player, TTS/STT, LLMs via Ollama, game engine, and history logs',
        caption: 'High-level system architecture',
      },
      {
        src: whisperwolfBuilt,
        alt: 'Summary slide: a werewolf game with 1 playable character, 4 roles and NPC agents, and day/night phases',
        caption: 'What we built: setting, roles, and the day/night game loop',
      },
    ],
    githubLink: 'https://github.com/Daniel-Fejdych/F20CA-Games-3',
  },
  {
    slug: 'data-visualization',
    title: 'EAP Insights',
    meta: 'Group project (lead) · F20DV Data Visualisation & Analytics',
    briefDescription: 'An interactive choropleth exploring two decades of growth across 36 East Asia & Pacific countries.',
    description:
      'Led a four-person team building a data-story site tracking economic, demographic, and social change across 36 East Asia & Pacific countries from 2005 to 2023. Built the Python data-cleaning pipeline that reconciled 12 World Bank indicators into one dataset the whole team could build charts from, then designed the interactive choropleth: an indicator dropdown, a play/pause year slider, zoom and pan, and a dynamic panel ranking the top and bottom three countries. Also shaped the site’s overall story structure and layout.',
    tags: ['D3.js', 'Python', 'Tableau', 'TopoJSON'],
    imageLabel: 'EAP Insights image',
    image: dvHeader,
    imageAlt: 'EAP Insights homepage: economic development through demographic and social transition',
    keyFeatures: [
      'Cleaning pipeline: WDI DataBank indicators filtered to 36 East Asia, Southeast Asia, and Pacific countries, merged into a single country-year panel, with attributes over 45% missing dropped',
      'Interactive choropleth map: indicator dropdown, play/pause year slider (2005–2023), zoom and pan, and a dynamic panel ranking the top and bottom three countries per year',
      'Correlation analysis across all 12 indicators: GDP per capita correlates strongly with health expenditure (88%), life expectancy (79%), and urbanisation (71%), and inversely with birth rate (−66%) and fertility (−62%)',
      'A six-section storytelling structure (home, GDP overview, regional map, demographics, social, conclusion) guiding the reader through two decades of data',
    ],
    challenges:
      "The choropleth's TopoJSON map geometry used ISO numeric country codes while the World Bank data used alpha-3 codes, so every country rendered grey until a lookup table reconciled the two. A second bug meant the zoom's clip-path shrank along with the zoom transform, cutting off parts of the map after any zoom interaction; replacing it with D3's translateExtent to constrain panning within the SVG bounds fixed it without the clipping side effect.",
    gallery: [
      {
        src: dvChoropleth,
        alt: 'The live interactive choropleth map showing GDP per capita by country and region',
        label: 'Live Site',
        caption: 'The live interactive choropleth: GDP per capita by country, 2005–2023',
      },
      {
        src: dvCleaning,
        alt: 'Data cleaning and preparation steps, with a missing-value heatmap by region and indicator',
        label: 'Data Cleaning',
        caption: 'Cleaning steps and a missing-value heatmap by region and indicator',
      },
      {
        src: dvEdaInsights,
        alt: 'Correlation matrix across all 12 indicators with three headline insights',
        label: 'EDA Insights',
        caption: 'Correlation matrix across all 12 indicators, with the three headline insights',
      },
    ],
    link: 'https://adam-pop.github.io/eap_insights/',
    linkLabel: 'Live site',
    githubLink: 'https://github.com/adam-pop/eap_insights',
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
    image: futurehomeHeader,
    imageAlt: 'Big Plum Tech: Save Money on Your Energy Bill, app preview',
    keyFeatures: [
      'Live device status overview: named smart devices (thermostat, security camera, smart speaker, solar panel, and more) with per-device status, room, and 24-hour kWh usage',
      'Home energy summary and generation charts, tracking consumption against renewable generation over the past week',
      'Daily energy reminder panel that surfaces low energy levels and stays visible for at-a-glance tracking',
      'Role-based auth over Node, Express, and MariaDB, hardened against SQL injection with input sanitization and strict validation on every endpoint',
    ],
    challenges:
      "Branded and shipped as Big Plum Tech, \"Save Money on Your Energy Bill\": control your smart products, monitor energy usage, and simplify your daily routines from the palm of your hand. Getting from a working prototype to something demo-ready meant hardening every endpoint against SQL injection with input sanitization and strict validation, since the smart-device controls accept arbitrary device names and settings from the user. The team demoed it live over an ngrok tunnel rather than a deployed server, so reliability under real, unpredictable input mattered more than it would have behind a staging environment.",
    gallery: [
      {
        src: futurehomeDevices,
        alt: 'Device Status Overview screen listing named smart devices with status, room, and usage',
        caption: 'Device status overview: per-device state, room, and 24-hour usage',
      },
      {
        src: futurehomeCharts,
        alt: 'Home Energy Summary and Energy Generation Metrics charts',
        caption: 'Weekly energy consumption vs. renewable generation',
      },
      {
        src: futurehomeDashboard,
        alt: 'Full dashboard with energy reminder panel and a zoomable 24-hour usage chart',
        caption: 'The full dashboard, with a zoomable 24-hour usage chart',
      },
    ],
    githubLink: 'https://github.com/RidSoftware/BigPlumTech',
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
    image: genreDatasets,
    imageAlt: 'Data pipeline: Last.fm to Cover Art Archive and AcousticBrainz, yielding 50,000 clean entries',
    keyFeatures: [
      'Automated pipeline across 10 genres: 1,100 MusicBrainz IDs pulled per genre from Last.fm, cross-referenced for both cover art and metadata',
      '30+ HSV/LAB colour and Hough-transform features engineered from album art via scikit-image, alongside TF-IDF + TruncatedSVD text features from metadata',
      'Baseline classical models (scikit-learn) benchmarked head-to-head against a CNN (TensorFlow) on the same cleaned, rebalanced dataset',
      'Exploratory analysis before modelling: K-means clustering of album-cover embeddings (PCA 2D), genre-duration distributions, and a k-NN baseline sweep across K values',
    ],
    challenges:
      'Genre representation in the raw Last.fm pull was badly skewed, roughly 5:1 between the most and least common genres, which would have let a model just learn to predict the majority class and still look accurate. Fixing that meant resampling before any modelling started, then comparing the two model families on the same rebalanced split, so the 13 to 23 percentage point gap between metadata and album art was actually about which signal predicts genre better, not an artefact of which classes each model happened to see more of.',
    gallery: [
      {
        src: genrePipeline,
        alt: 'Pipeline and technologies: Last.fm, pandas, scikit-learn, scikit-image, TensorFlow, and matplotlib',
        label: 'Pipeline',
        caption: 'Data pipeline: Last.fm through pandas, scikit-learn, and TensorFlow to evaluation',
      },
      {
        src: genreEda,
        alt: 'Exploratory data analysis: album-cover clusters, genre-duration patterns, and a k-NN accuracy sweep',
        label: 'EDA',
        caption: 'Exploratory analysis: album-cover clusters, genre-duration patterns, and a k-NN baseline sweep',
      },
      {
        src: genreMlpTraining,
        alt: 'MLP training and validation accuracy and loss over 54 epochs',
        label: 'MLP',
        caption: 'MLP training curve on TF-IDF + TruncatedSVD metadata features',
      },
      {
        src: genreCnnTraining,
        alt: 'CNN training and validation accuracy and loss over 100 epochs',
        label: 'CNN',
        caption: 'CNN training curve on raw album art',
      },
    ],
    githubLink: 'https://github.com/adam-pop/group-coursework-data-alchemists',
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
    image: phototaxisSim,
    imageAlt: 'e-puck robot in the Webots simulation environment',
    video: { src: 'phototaxis-demo.mp4', poster: 'phototaxis-poster.jpg' },
    keyFeatures: [
      'Subsumption architecture across three prioritized behaviours: obstacle avoidance, phototaxis, and wander',
      'Braitenberg-style weighted sensor fusion with directional weighting (1.5× front, 0.5× rear)',
      '19 sensor inputs processed per control cycle for smooth differential-drive steering',
      '100% obstacle avoidance, 1.5–2.5m light detection range, under 3 seconds to react to a repositioned light',
    ],
    challenges:
      'Sensor readings differ by position around the ring, so the controller normally has a clear direction to turn: whichever side reads higher (or lower) after a collision. The edge case was when every sensor read the same value at once, there was no min or max to break the tie, so the robot had no signal for which way to turn and could stall against an obstacle. Fixing it meant adding an explicit fallback rule for that tie case, rather than assuming the sensor ring would always produce a clean gradient.',
    gallery: [
      {
        src: phototaxisIssueNotes,
        alt: 'Annotated simulation view describing the sensor tie-break issue',
        caption: "Working notes on the tie-break edge case: no min or max when all sensors agree",
      },
      {
        src: phototaxisIssueDiagram,
        alt: 'Diagram of two possible paths around an obstacle depending on sensor alignment',
        caption: 'Two divergent paths around an obstacle depending on which side reads higher',
      },
    ],
  },
  {
    slug: 'job-scheduler',
    title: 'Multi-Threaded Job Scheduler',
    meta: 'Individual project · 22/22 on lecturer-graded concurrency tests',
    briefDescription: 'A thread-safe Java scheduler that scored a perfect 22/22 on lecturer-graded concurrency tests.',
    description:
      "Thread-safe job coordination engine in Java using explicit lock-based synchronization (ReentrantLock, Condition) for precise condition signalling and fine-grained mutual exclusion, the coursework's required 'extrinsic monitor' pattern, without synchronized, signalAll(), or busy-waiting. Jobs are matched against waiting servers in FIFO order across mixed server types, with a priority queue reserving ComputeServers for the highest server IDs first. Scored a perfect 22/22 across all six user requirements, verified by the lecturer's autograder across 44 repeated concurrent runs with zero failures.",
    tags: ['Java', 'Concurrency', 'Multithreading'],
    imageLabel: 'Job scheduler image',
    keyFeatures: [
      'Explicit extrinsic monitors only: ReentrantLock + Condition, no synchronized, no signalAll(), no busy-waiting or Thread.sleep()',
      'FIFO job queue matched against a type-keyed map of waiting servers, supporting mixed server types and any arrival order between jobs and server logins',
      'A PriorityQueue with a custom comparator reserves ComputeServers for the highest server IDs first, without disturbing FIFO order for other server types',
      'Per-server Condition objects wake each waiting thread individually by name once assigned, rather than a broadcast signalAll()',
    ],
    challenges:
      "The coursework required extrinsic monitors (ReentrantLock and Condition) with signalAll() explicitly banned, so each waiting server thread needed its own Condition to be woken individually once assigned, rather than waking every thread and having them all re-check. Getting ComputeServer prioritization right (highest server IDs served first) without breaking FIFO order for jobs meant briefly re-sorting the waiting ComputeServers into a PriorityQueue at match time, assigning off the top, then folding the remainder back into the waiting list. The lecturer's autograder ran every requirement four times over; the implementation passed all of them, 22 out of 22 marks with zero bad runs.",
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
];
