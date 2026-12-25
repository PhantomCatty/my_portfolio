import profilePic from './assets/profile.webp';
import img1_1 from './assets/img1_1.webp';
import img1_2 from './assets/img1_2.webp';
import img2_1 from './assets/img2_1.webp';
import img3_1 from './assets/img3_1.webp';
import img3_2 from './assets/img3_2.webp';
import img4_1 from './assets/img4_1.webp';
import img4_2 from './assets/img4_2.webp';

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\.?\//, '')}`;
const media = (name) => asset(`media/${name}`);

// Set githubUrl once your curated public repositories are pinned.
export const SITE_LINKS = {
  email: 'duanzhenming_seu@163.com',
  resume: 'Zhenming_Duan_CV.pdf',
  steam: 'https://store.steampowered.com/app/5066850/LUMINA/',
  itch: 'https://nekokop.itch.io/',
  luminaArchive: 'https://phantomcatty.github.io/LUMINA_Website/',
  githubUrl: '',
};

export const USER_PROFILE = {
  id: 'APPLICANT',
  name: 'Zhenming Duan',
  roleTitle: 'Technical Game Developer & Creative Technologist',
  avatar: profilePic,
  bio: 'An explorer of interactive frontiers, a technical generalist, and a bridge between disciplines — uniting gameplay engineering, systems architecture, technical art, and experience-driven design.',
  quickFacts: [
    { label: 'EDUCATION', value: 'B.Eng. Software Engineering, Southeast University' },
    { label: 'INDUSTRY', value: 'Commercial Game System Designer & Client Engineer' },
    { label: 'CURRENTLY', value: 'Solo Developer — LUMINA: Echoes of Astalia (Unity 6)' },
  ],
  attributes: [
    { label: 'ENGINEERING', text: 'Unity 6 / C# / C++ / Win32 / TypeScript' },
    { label: 'GRAPHICS & TA', text: 'HLSL / URP / Blender / Motion Pipelines' },
    { label: 'SYSTEMS & ECONOMY', text: 'Game Balance, Progression & Data Pipelines' },
    { label: 'COLLABORATION', text: 'Cross-Functional Delivery & Documentation' },
  ],
};

export const LUMINA_PROJECT = {
  id: 'lumina',
  name: 'LUMINA',
  subtitle: 'Echoes of Astalia',
  type: 'Narrative Life Sim · Desktop Companion',
  categories: ['systems', 'interactive'],
  teamContext: 'Solo Developer',
  role: 'Solo Developer (Architecture, Character AI, Technical Art, Narrative)',
  platform: 'Windows · Unity 6 / C# / URP · In Development',
  recognition: 'Steam Coming Soon (App ID 5066850)',
  desc: 'A shared everyday life with a virtual character — combining first-person 3D exploration, VTuber career simulation, and Windows desktop focus sessions.',
  highlights: [
    'Decoupled CharacterAIService & CharacterPerformanceService via shared CharacterBrainModel',
    'Win32 window management for Windows desktop embedding, input handling, and host recovery',
    'CSV/XLSX → C#/JSON data-driven pipeline powering 522 dialogue records across 27 dialogue trees',
    'URP day–night lighting, baked lightmaps, material switching, and fallback validation logic',
  ],
  tag: [
    'Character AI & Performance',
    'Win32 Desktop Integration',
    'Data-Driven Tools',
    'URP Lighting & Technical Art',
  ],
  detailedDesc: `In **LUMINA: Echoes of Astalia**, the player is a prototype AI sharing a home with a struggling indie VTuber. Everyday routines, a streaming career, and a growing relationship unfold alongside the mystery of the player's origins.

As sole developer, I take responsibility for gameplay architecture, character AI, character performance, 3D production, environment lighting, and narrative tooling while leveraging AI-assisted development workflows.

### Intent and Expression Architecture
\`CharacterAIService\` handles behavior selection, navigation, and state. \`CharacterPerformanceService\` handles animation, gaze, IK, expressions, and lip sync. A shared \`CharacterBrainModel\` connects the two, allowing decision and expression to run at different update intervals and stay responsive in companion mode.

### Windows Desktop Integration (Win32)
Implemented native Windows desktop embedding through Win32 window management, handling transparent desktop attachment, input routing, and recovery logic when the Windows desktop host resets or changes display configuration.

### Data-Driven Narrative & Focus Loop
Built a focus-session loop linking character companionship, completion dialogues, player self-evaluation, and in-game rewards. Dialogue, quest, and cutscene systems are driven by custom CSV/XLSX export tools that generate C# configuration classes and JSON data—maintaining **522 dialogue records across 27 dialogue-tree definitions**.

### Visual Pipeline & Collaborators
I built Astalia's 3D game model, motion creation pipeline, scene layout, URP day–night lighting, baked lightmaps, and fallback validation logic. Original character illustration by **DaiDie**; supporting characters use VRoid or similar editors alongside disclosed purchased assets and functional plugins.`,
  contentCards: [
    { type: 'link', content: SITE_LINKS.luminaArchive, description: 'Launch Interactive Showcase (3D & Systems Lab)' },
    { type: 'link', content: SITE_LINKS.steam, description: 'View on Steam' },
    { type: 'link', content: 'https://phantomcatty.github.io/Astalia_Stellaris/', description: 'Origins & Resource Credits' },
    { type: 'image', content: media('resident.webp') },
    { type: 'image', content: media('story.webp') },
  ],
};

export const LUMINA_CLIPS = [
  { file: 'idle.mp4', poster: 'focus.webp', label: 'Companionship', desc: 'A companion experience alongside the player’s own activities.' },
  { file: 'streaming.mp4', poster: 'streaming.webp', label: 'Streaming life', desc: 'A glimpse into Astalia’s life as an independent VTuber.' },
  { file: 'time.mp4', poster: 'resident.webp', label: 'Time & atmosphere', desc: 'Light and time transform the atmosphere of the shared home.' },
];

export const PROJECTS = [
  LUMINA_PROJECT,
  {
    id: 'proj_02',
    name: 'CONTRACT OF FATE',
    type: 'Live Commercial F2P RPG',
    categories: ['commercial'],
    teamContext: 'Commercial Team · Xiamen Woobest',
    role: 'Game System Designer & Primary Numerical Designer',
    platform: 'Mobile (iOS / Android) · Live Service',
    recognition: '2.5M+ RMB Spring Festival Event Revenue',
    desc: 'Primary numerical designer and system designer for a live 3D anime-style hero collector RPG—leading economy modeling, cross-server monetization refactoring, and major seasonal events.',
    highlights: [
      'Led closed-loop resource economy & user-profile modeling for the Spring Festival event (2.5M+ RMB revenue)',
      'Rebuilt core numerical & cross-server monetization systems validated with Excel simulations and in-house Unity tools',
      'Coordinated cross-functional teams via Feishu to deliver critical event modules in 5 days against a 10-day schedule',
    ],
    tag: ['Game Economy & Balance', 'Live Operations', 'Quantitative Analytics', 'Cross-Team Production'],
    detailedDesc: `**Contract of Fate** is a live 3D Idle Card RPG featuring anime-style aesthetics and strategy elements. As a System and Numerical Designer, I focused on optimizing the game's economy, analyzing live metrics (ROAS, ARPU, ARPPU, DAU), and leading high-revenue seasonal events.

### Key Contributions & Design Decisions
* **Numerical System Refactoring**: Rebuilt mathematical foundations for core systems, including complex cross-server monetization modules. Validated balance and progression curves using Excel simulations and custom in-house Unity testing tools.
* **Major Event Economy Design**: Led the comprehensive numerical design for the Spring Festival update. Accounted for progression discrepancies across servers by grouping reward structures by server start time, building a closed-loop economy across RMB, primary currency, and in-game resources. The event contributed **over 2.5 million RMB** in revenue.
* **Cross-Functional Production**: Acted as a coordination hub across art, engineering, and QA using Feishu/Lark—delivering critical event modules on a compressed 5-day timeline (vs. 10-day original schedule) with 100% on-time delivery.`,
    contentCards: [
      { type: 'link', content: 'https://play.google.com/store/apps/details?id=com.mover.twmysq&pli=1', description: 'View on Google Play' },
      { type: 'image', content: img2_1 },
    ],
  },
  {
    id: 'proj_atmos',
    name: 'ATMOSPHERIC SCATTERING',
    subtitle: 'Real-Time Volumetric Cloud Rendering',
    type: 'Computer Graphics Research',
    categories: ['systems', 'interactive'],
    teamContext: 'Academic Research · Southeast University',
    role: 'Graphics Researcher & Shader Programmer',
    platform: 'Unity SRP · HLSL / ShaderLab',
    recognition: 'Supervised Undergraduate Graphics Research (SRTP)',
    desc: 'Real-time physically-based volumetric cloud rendering in Unity SRP using Mie scattering, ray marching, and 3D texture sampling for multiple-scattering approximation.',
    highlights: [
      'Implemented physically-based Cloud Marching shaders in Unity ShaderLab and HLSL on SRP',
      'Investigated external (multiple) scattering in cloud media via per-step 3D texture storage',
      'Applied weighted probability density random sampling to improve scattering accuracy in real time',
    ],
    tag: ['Real-Time Rendering', 'HLSL / ShaderLab', 'Ray Marching', 'Mie Scattering'],
    detailedDesc: `Supervised by Lecturer Hui Tang at **Southeast University** (11/2022–10/2023), this research project explored physically-based real-time volumetric cloud rendering within Unity's Scriptable Render Pipeline (SRP).

### Technical Approach & Decisions
* **Volumetric Ray Marching & Mie Scattering**: Proposed and implemented a real-time volumetric cloud rendering pipeline combining ray marching with Mie phase functions in Unity ShaderLab and HLSL.
* **Multiple-Scattering Approximation**: Addressed the computational cost of external (multiple) scattering among cloud medium particles by storing per-step sampling data in **3D textures**.
* **Weighted Sampling**: Applied random sampling with weighted probability density calculations to improve visual accuracy and stability while maintaining real-time frame budgets.`,
    contentCards: [],
    visualSpec: {
      codeLabel: 'HLSL / SRP',
      title: 'Ray Marching & Mie Scattering Pipeline',
      metrics: ['Unity SRP', '3D Texture LUT', 'Weighted PDF Sampling'],
    },
  },
  {
    id: 'proj_zunwu',
    name: 'ZUN WU ER SHANG',
    subtitle: 'Roguelike Reverse Tower Defense',
    type: 'Shipped Indie Game (Steam)',
    categories: ['systems', 'commercial'],
    teamContext: 'Indie Team · Released on Steam',
    role: 'Game Developer (Localization, Framework & Release)',
    platform: 'PC (Windows · Steam) · Unity / C#',
    recognition: 'Best Business Value Award — 3rd CUSGA',
    desc: 'Late-stage engineering, real-time localization architecture, framework migration, and Steam release preparation for an award-winning Roguelike reverse tower defense title.',
    highlights: [
      'Won the Best Business Value Award at the 3rd CUSGA (China University Students Game Awards)',
      'Implemented real-time language switching architecture using Unity ScriptableObject',
      'Handled Steam store listing integration, bug fixing, framework migration, and Tencent Cloud Game SDK integration',
    ],
    tag: ['Shipped on Steam', 'Unity ScriptableObject', 'Localization', 'Team Delivery'],
    detailedDesc: `**Zun Wu Er Shang** is a Roguelike Reverse Tower Defense game released on Steam (08/2023–05/2024). Joining the team during late-stage production, I focused on engineering polish, release readiness, and cross-platform services.

### Key Technical Contributions
* **Real-Time Localization System**: Designed and implemented instant runtime language switching built on **Unity ScriptableObject** data assets, decoupling text/UI tables from scene logic.
* **Release & Platform Integration**: Executed framework migration, late-stage bug fixing, Steam store listing setup, and **Tencent Cloud Game** service integration.
* **Recognition**: Awarded **Best Business Value Award** at the 3rd China University Students Game Awards (CUSGA).`,
    contentCards: [],
    visualSpec: {
      codeLabel: 'SHIPPED · STEAM',
      title: '3rd CUSGA — Best Business Value Award',
      metrics: ['Unity C#', 'ScriptableObject i18n', 'Tencent Cloud Game'],
    },
  },
  {
    id: 'proj_03',
    name: "NEKOS' WAR",
    type: '2D Real-Time Tactical Tower Defense',
    categories: ['systems', 'commercial'],
    teamContext: 'Solo Developer',
    role: 'Solo Developer (System Architecture, Programming, Balance)',
    platform: 'PC (Windows) · Unity / C#',
    desc: 'Hybridizes tower defense progression with RTS micro-management: command mobile Cat Operators, manage Coffee reserves, and scale through a modular damage pipeline.',
    highlights: [
      'Engineered a customizable multi-stage Modular Damage Calculator (Vulnerability, Additive, Multiplicative, Armor Pen)',
      'Designed dual-layer progression balancing immediate Hero Leveling vs. global Roguelike Artifacts',
      'Inspectable C# source excerpts (AgentCharacter, BuffCalculator, StatModifier) & Design Statement PDF',
    ],
    tag: ['Modular Damage Calculator', 'Dual-Layer Economy', 'C# Architecture'],
    detailedDesc: `**Nekos' War** hybridizes the structural progression of Tower Defense with the micro-management of Real-Time Strategy (RTS). Instead of static towers, players command mobile Agents with distinct classes and active skills.

### Architecture & Design Decisions
* **Modular Damage Calculator**: Engineered a custom calculator module (\`BuffCalculator.cs\` & \`StatModifier.cs\`) categorizing modifiers (Vulnerability, Additive, Multiplicative, Armor Pen, Final Damage) and processing them in a configurable pipeline. Intricate buffs and debuffs compose without hard-coded interaction logic.
* **Dual-Layer Progression Economy**: Created a strategic tension between spending tokens on immediate Hero Leveling vs. purchasing Roguelike Artifacts that provide global passive synergies.
* **Visual Disclosure**: Some visual assets were generated with AI tools so development effort stayed focused on system architecture and gameplay balance verification.`,
    contentCards: [
      { type: 'link', content: 'https://nekokop.itch.io/nekos-war', description: 'Play on itch.io' },
      { type: 'link', content: './Design_Statement_Nekos_War.pdf', description: 'Read Design Statement (PDF)' },
      { type: 'image', content: img3_1 },
      { type: 'image', content: img3_2 },
    ],
    codeSnippets: [
      { fileName: 'AgentCharacter.cs', language: 'csharp', path: '/code-snippets/nekos-war/AgentCharacter.cs' },
      { fileName: 'BuffCalculator.cs', language: 'csharp', path: '/code-snippets/nekos-war/BuffCalculator.cs' },
      { fileName: 'StatModifier.cs', language: 'csharp', path: '/code-snippets/nekos-war/StatModifier.cs' },
    ],
  },
  {
    id: 'proj_04',
    name: 'SWEET EXODUS',
    type: '2D Puzzle-Platformer',
    categories: ['systems', 'interactive'],
    teamContext: 'Solo Remake · Game Jam Origin (Team of 6)',
    role: 'Project Leader & Solo Remake Developer',
    platform: 'PC (Windows) · Unity / C#',
    recognition: 'Best Level Design Nomination — Tencent Game Dev Challenge (Nanjing)',
    desc: 'Constraint-based platformer built around a single-key Cyclic Action System (Jump → Dash → Float), FSM Boss AI, and Sutherland–Hodgman polygon geometry cropping.',
    highlights: [
      'Origin prototype won Best Level Design Nomination at Tencent University Game Dev Challenge (Nanjing)',
      'Single-key Cyclic Action System turns movement constraints into rhythmic puzzle planning',
      'Includes Finite State Machine Boss AI, Prefab level streaming, and PolygonCropper.cs source excerpt',
    ],
    tag: ['Constraint-Based Design', 'Finite State Machine', 'Geometry Algorithm'],
    detailedDesc: `**Sweet Exodus** is a comprehensive solo remake of **Sweet Adventure**—a 3-day Game Jam prototype I led (team of 6) that earned the **Best Level Design Nomination** at the Tencent University Game Development Challenge (Nanjing Division).

### Design: The Cyclic Action Mechanic
* **Input Constraints as Strategy**: Jump, Dash, and Float are mutually exclusive states bound to a single execution key and cycled in sequence—shifting platforming from pure reflex to rhythmic planning.
* **Onboarding & Level Flow**: Addressed unclear objectives in playtesting by building Timeline & Cinemachine opening guidance sequences alongside mechanic-driven puzzle stages.

### Technical: Architecture, AI & Geometry
* **Modular Level Management**: Implemented a Prefab-based level streaming system for seamless scene transitions.
* **FSM Boss AI**: Built multi-phase Boss AI via Finite State Machines for readable yet challenging encounter transitions.
* **Geometry Clipping**: Implemented \`PolygonCropper.cs\` (inspectable below) for procedural polygon cropping.`,
    contentCards: [
      { type: 'link', content: 'https://nekokop.itch.io/sweet-exodus', description: 'Play on itch.io' },
      { type: 'link', content: './Design_Statement_Sweet_Exodus.pdf', description: 'Read Design Statement (PDF)' },
      { type: 'image', content: img4_1 },
      { type: 'image', content: img4_2 },
    ],
    codeSnippets: [
      { fileName: 'PolygonCropper.cs', language: 'csharp', path: '/code-snippets/sweetadv/PolygonCropper.cs' },
    ],
  },
  {
    id: 'proj_01',
    name: 'ASTALIA STELLARIS',
    type: 'Cross-Media Virtual Identity Experiment',
    categories: ['interactive'],
    teamContext: 'Solo Producer & Performer (with Commissioned Art)',
    role: 'Producer, Technical Artist, Narrative Designer, Virtual Performer',
    platform: 'Bilibili Live · Live2D · Unity / Blender · RVC',
    desc: 'A cross-media experiment born from a 2024 player-community crisis—combining real-time voice conversion (RVC), Live2D performance, and 3D assets to explore virtual companionship.',
    highlights: [
      'Integrates Real-Time Voice Conversion (RVC), Live2D performance, and custom 3D Unity/Blender assets',
      'Ethnographic & narrative inquiry into emotional resonance between players and virtual characters',
      'Direct conceptual predecessor to LUMINA: Echoes of Astalia',
    ],
    tag: ['Interactive Media', 'Live2D & RVC', '3D Character Production', 'Narrative Research'],
    detailedDesc: `**Astalia Stellaris** is a cross-media project integrating VTuber live performance, AI voice technology, and 3D game assets. Born from a 2024 community crisis surrounding *Blue Archive*, it evolved from my role as a community organizer into an interactive inquiry into digital identity and emotional solace.

> "Not everyone has the ability to obtain love, but everyone is worthy of it."

By combining the immediate companionship of live streaming (powered by RVC real-time voice conversion on Bilibili) with 3D game asset production in Unity and Blender, Astalia Stellaris became the conceptual foundation for **LUMINA: Echoes of Astalia**.`,
    contentCards: [
      { type: 'link', content: 'https://phantomcatty.github.io/Astalia_Stellaris/', description: 'View Concept Website' },
      { type: 'image', content: img1_1 },
      { type: 'image', content: img1_2 },
    ],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    period: '02/2026 – Present',
    org: 'Integrix Works (Independent)',
    role: 'Solo Game Developer & Designer',
    location: 'LUMINA: Echoes of Astalia',
    bullets: [
      'Architecting a Unity 6 narrative companion game uniting 3D exploration, VTuber simulation, and Win32 Windows desktop focus sessions.',
      'Built decoupled Character AI & Performance services, CSV/XLSX→C#/JSON narrative pipeline (522 dialogue records / 27 trees), and URP day–night lighting with fallback validation.',
    ],
  },
  {
    period: '07/2024 – 02/2025',
    org: 'Xiamen Woobest Interactive Network Technology (Chengdu)',
    role: 'Game System Designer',
    location: 'Contract of Fate (Live F2P RPG)',
    bullets: [
      'Analyzed live KPIs (ROAS, ARPU, ARPPU, DAU) and rebuilt core numerical & cross-server monetization systems validated via Excel and in-house Unity tools.',
      'Led closed-loop resource economy design for the Spring Festival event (2.5M+ RMB revenue) and coordinated cross-functional Feishu delivery in 5 days against a 10-day plan.',
    ],
  },
  {
    period: '07/2023 – 04/2024',
    org: 'Nanjing Xiandi Information Technology',
    role: 'Game Development Engineer',
    location: 'Commercial Web & Mobile Games',
    bullets: [
      'Contributed to flagship version upgrades, chat system redevelopment, and engine migration from Egret to Cocos Creator (FairyGUI).',
      'Built PureMVC TypeScript clients and PHP/ThinkPHP backend APIs; authored module documentation and high-risk API specs to stabilize legacy codebases across teams.',
    ],
  },
];

export const EDUCATION_AND_HONORS = {
  education: {
    school: 'Southeast University',
    degree: 'B.Eng. in Software Engineering',
    period: '09/2020 – 06/2024',
    gpa: 'Junior GPA 3.75/4.0 · Senior GPA 3.81/4.0 · Overall 3.54/4.0',
    courses: 'Data Structures, Algorithm Design & Analysis, Operating Systems, Computer Graphics',
  },
  honors: [
    { year: '2024', title: 'Best Business Value Award', detail: '3rd CUSGA (China University Students Game Awards) — Zun Wu Er Shang' },
    { year: '2023', title: 'Best Level Design Nomination', detail: 'Tencent University Game Development Challenge (Nanjing) — Sweet Adventure' },
    { year: '2023', title: 'Honorable Mention', detail: 'Mathematical Contest in Modeling (MCM/ICM)' },
    { year: '2022', title: 'Challenge Completion Award', detail: 'Unity NewbiesJam — End as Q (Project Leader & Sole Programmer)' },
  ],
};

export const DISCIPLINES = [
  {
    id: 'code',
    label: 'Gameplay & Systems Engineering',
    title: 'Make the architecture hold.',
    note: 'Decoupled systems, engine pipelines, and runtime reliability in service of player experience.',
  },
  {
    id: 'art',
    label: 'Technical Art & Graphics',
    title: 'Make the world tangible.',
    note: 'From HLSL volumetric scattering and URP lighting to Blender rigging and motion pipelines.',
  },
  {
    id: 'design',
    label: 'Game & Economy Design',
    title: 'Make every constraint meaningful.',
    note: 'Closed-loop commercial economies, cyclic gameplay mechanics, and quantitative tuning.',
  },
  {
    id: 'tool',
    label: 'Workflows & Collaboration',
    title: 'Bridge engineering, art, and teams.',
    note: 'Data-driven export tooling, AIGC production pipelines, and clear cross-team documentation.',
  },
];

export const SKILL_NODES = [
  { id: 'c2', label: 'Languages & System Programming', category: 'code', level: 'ENGINEERING', desc: 'Proficient in C# for Unity development. Experienced in C++ system programming (including a compiler and raw Win32 API desktop integration), Java, and TypeScript.' },
  { id: 'c3', label: 'Game Engines', category: 'code', level: 'ENGINEERING', desc: 'Extensive production experience in Unity 6 (URP, SRP, Scripting API, Physics, UI, ScriptableObject), Cocos Creator, Egret (PureMVC), and foundational Unreal Engine 5.' },
  { id: 'c4', label: 'Gameplay & AI Architecture', category: 'code', level: 'ENGINEERING', desc: 'Decoupled Character AI / Performance services, utility-based behavior dispatchers, multi-stage modular damage pipelines, 3D/2D controllers, and multi-phase FSM Boss AI.' },
  { id: 'c5', label: 'Computer Graphics & Math', category: 'code', level: 'ENGINEERING', desc: 'Solid academic foundation in Computer Graphics: implemented a Path Tracer from scratch and researched real-time volumetric cloud rendering (Mie scattering, ray marching, 3D textures).' },
  { id: 'a2', label: 'Shaders & Rendering Pipelines', category: 'art', level: 'TECH ART', desc: 'Authoring HLSL, ShaderLab, and Shader Graph effects; configuring URP day–night lighting, baked lightmaps, material switching, and stylized character rendering.' },
  { id: 'a3', label: 'Tools & Pipeline Automation', category: 'art', level: 'TECH ART', desc: 'Building CSV/XLSX → C#/JSON data generators, shader migration scripts, runtime animation previews, and developer consoles for rapid iteration.' },
  { id: 'a4', label: '3D Character & Motion Production', category: 'art', level: 'TECH ART', desc: 'Modeling and rigging stylized 3D characters in Blender (including Astalia and Monster Hunter Wilds character mods) with clean topology and motion pipelines for engine integration.' },
  { id: 'd2', label: 'System & Economy Design', category: 'design', level: 'DESIGN', desc: 'Architecting live F2P gameplay loops and closed-loop resource economies; validating balance via Excel simulations, KPI analysis (ROAS/ARPU/ARPPU/DAU), and Unity testing tools.' },
  { id: 'd3', label: 'Software Architecture Patterns', category: 'design', level: 'DESIGN', desc: 'Applying PureMVC, EventBus, ServiceLocator, Observer, and State patterns to maintain decoupled, testable codebases across solo and team projects.' },
  { id: 'd4', label: 'Procedural Content Generation', category: 'design', level: 'DESIGN', desc: 'Developing automated level generation tools, including Wave Function Collapse (WFC) for coherent spatial structures and geometric polygon cropping.' },
  { id: 't2', label: 'AIGC & Creative Pipelines', category: 'tool', level: 'WORKFLOW', desc: 'Integrating Stable Diffusion, ComfyUI, LoRA style training, RVC voice conversion, and Suno AI into rapid prototyping and independent production workflows.' },
  { id: 't3', label: 'Cross-Team Collaboration', category: 'tool', level: 'WORKFLOW', desc: 'Managing multi-disciplinary schedules via Feishu/Lark and Git/GitHub, documenting legacy APIs, and writing clear GDDs and technical specs to align engineering and art.' },
];
