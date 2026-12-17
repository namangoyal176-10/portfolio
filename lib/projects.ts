const git = 'https://github.com/namangoyal176-10';

export type Project = {
  slug: string;
  name: string;
  category: string;
  tone: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture?: string;
  challenge?: string;
  status: string;
  future: string;
  repo?: string;
  demo?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    slug: 'repomind', name: 'RepoMind', category: 'Developer tools', tone: 'violet',
    summary: 'Explore unfamiliar GitHub codebases through an interactive file browser, dependency graph, and contribution workspace.',
    problem: 'Finding entry points, tracing dependencies, and identifying a suitable first issue can take hours in an unfamiliar repository.',
    solution: 'RepoMind turns a public GitHub repository into a browsable workspace built from its file tree, source analysis, and issue data.',
    features: ['Repository metrics and language breakdown', 'Line-numbered source explorer with GitHub permalinks', 'Interactive dependency graph and open-issue filters', 'Optional Gemini-powered search and source-cited Q&A'],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'React Flow', 'SQLite', 'Gemini'],
    architecture: 'A Next.js frontend calls a FastAPI service that reads GitHub data and analyzes import relationships. Analyses are cached against repository and commit IDs through SQLAlchemy.',
    challenge: 'Static analysis can leave imports unresolved. The graph marks those edges explicitly, and the dashboard reports partial coverage.',
    status: 'Public demo', future: 'Expand static dependency resolution across additional languages.',
    repo: git + '/REPOMIND', demo: 'https://repomind-2u64.vercel.app/', image: '/projects/repomind.webp',
  },
  {
    slug: 'quantengine', name: 'QuantEngine AI', category: 'AI & research', tone: 'cyan',
    summary: 'A market research and paper-trading terminal for exploring NSE equities with clearly labeled simulated data.',
    problem: 'Learning to evaluate strategies requires a way to compare results across time and practice trade planning without placing real orders.',
    solution: 'QuantEngine combines charting, a trade planner, chronological strategy evaluation, and a paper ledger.',
    features: ['Candlestick charts and technical indicators', 'Strategy comparisons on development and holdout sets', 'Held-out model evaluation metrics in the demo', 'Paper trading, replay, and a simulated order book'],
    stack: ['Next.js', 'TypeScript', 'Python', 'FastAPI', 'SQLite', 'PostgreSQL'],
    architecture: 'A Next.js terminal uses same-origin API routes to reach FastAPI. The backend supports SQLite for local runs and PostgreSQL for hosted setups.',
    challenge: 'The public demo labels simulated evidence and withholds new forecast probabilities. Paper fills use synthetic prices.',
    status: 'Public simulation demo', future: 'Extend research comparisons with authorized historical datasets.',
    repo: git + '/QUANTENGINE', demo: 'https://quantengine-sable.vercel.app/', image: '/projects/quantengine.webp',
  },
  {
    slug: 'splitzoo', name: 'SplitZoo', category: 'Mobile & full stack', tone: 'mint',
    summary: 'A team-built Android app for recording shared expenses, splitting bills, and tracking group balances.',
    problem: 'Shared expenses become difficult to settle when people pay different amounts or use different currencies.',
    solution: 'The Android client records expenses and settlements and computes member balances. An Express API backs up group data in SQLite.',
    features: ['Equal, custom, percentage, and share-based splitting', 'Pairwise balance netting and settlement records', 'CameraX receipt capture and gallery upload', 'Currency conversion with offline fallback rates'],
    stack: ['Android', 'Kotlin', 'JavaScript', 'Express', 'SQLite', 'CameraX'],
    architecture: 'A Kotlin Android application handles the expense workflow and connects to a Node.js and Express backend with SQLite storage.',
    challenge: 'Split calculations account for rounding remainders so participant amounts sum to the original expense.',
    status: 'Team project · Android source', future: 'Improve reconciliation when group members make changes offline.',
    repo: git + '/SPLITZOO-MINIPROJECT',
  },
];

projects.push(
  {
    slug: 'flowmind', name: 'FlowMind AI', category: 'AI & research', tone: 'violet',
    summary: 'A workflow documentation workspace for turning a browser walkthrough into an editable team guide.',
    problem: 'Repeated live walkthroughs make it hard for teams to keep internal procedures consistent as a product changes.',
    solution: 'The public FlowMind site provides an interactive demo of its workflow guide experience.',
    features: ['Public interactive workflow demo', 'Structured workflow steps presented as a guide', 'Public product examples of editor, training, and drift-monitoring interfaces'],
    stack: ['Next.js', 'Cloudflare Workers'],
    status: 'Public demo', future: 'Publish a technical architecture and source link when available.',
    demo: 'https://flowmind-ai-web.namangoyal176.workers.dev/demo', image: '/projects/flowmind.webp',
  },
  {
    slug: 'smart-traffic', name: 'Smart Traffic Management System', category: 'AI & research', tone: 'cyan',
    summary: 'A traffic simulation that translates road occupancy into adaptive signal timings and displays intersection telemetry.',
    problem: 'Vehicle counts alone can miss how much road space is occupied, especially when traffic mixes vehicle sizes.',
    solution: 'The prototype uses OpenCV to estimate occupied road area and a directed graph to model the relationship between intersections.',
    features: ['Road-region occupancy measurements from video or test frames', 'Adaptive green timing and downstream simulation', 'Browser dashboard with telemetry and test presets', 'Emergency-priority scenario inside the simulation'],
    stack: ['Python', 'OpenCV', 'FastAPI', 'NetworkX', 'JavaScript'],
    architecture: 'OpenCV processes frames in a defined polygon. FastAPI exposes calculated timings and NetworkX intersection state to a vanilla JavaScript dashboard.',
    challenge: 'The vision pipeline uses a road region mask and morphological processing to estimate occupied area in the simulation.',
    status: 'Local simulation prototype', future: 'Evaluate the occupancy estimates against manually labeled video under different lighting conditions.',
    repo: git + '/SMART-TRAFFIC-MANAGEMENT-SYSTEM',
  },
);
