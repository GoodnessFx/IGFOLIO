export type Category = "all" | "clinic-websites" | "landing-pages" | "web-apps";

export interface Project {
  id: string;
  name: string;
  type: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
  result?: string;
  category: Category;
  featured?: boolean;
  palette: 0 | 1 | 2 | 3;
}

export const projects: Project[] = [
  {
    id: "gatepass",
    name: "GATEPASS",
    type: "Web App · Blockchain",
    description: "Decentralized NFT ticketing platform with on-chain access control and multi-currency payment rails.",
    tags: ["Solidity", "ERC-721", "React", "WalletConnect"],
    live: "https://gate-pass-sric.vercel.app",
    github: "https://github.com/GoodnessFx/GatePass",
    result: "↑ 12k+ tickets issued on-chain at launch",
    category: "web-apps",
    featured: true,
    palette: 0,
  },
  {
    id: "k9",
    name: "K9",
    type: "Web App · On-chain Intelligence",
    description: "AI-powered contract security scanner with rug-pull detection, whale tracking, and alpha signals.",
    tags: ["React", "Viem", "TanStack Query"],
    live: "https://k9-91b4.vercel.app",
    github: "https://github.com/GoodnessFx/K9",
    result: "↑ 3,000+ contracts scanned in first week",
    category: "web-apps",
    featured: true,
    palette: 1,
  },
  {
    id: "vibranium",
    name: "VIBRANIUM",
    type: "Smart Contract Guardian",
    description: "Autonomous guardian that detects exploits in real-time and pauses vulnerable DeFi protocols.",
    tags: ["Next.js", "Solidity", "GPT-4o", "BullMQ"],
    github: "https://github.com/GoodnessFx/VIBRRANIUM",
    result: "↑ 100% exploit detection in testnet trials",
    category: "web-apps",
    palette: 2,
  },
  {
    id: "sherlock",
    name: "SHERLOCK",
    type: "Multi-Agent AI",
    description: "Multi-agent AI system for market prediction via Bayesian updating and real-time signal processing.",
    tags: ["LangGraph", "Claude API", "ChromaDB"],
    github: "https://github.com/GoodnessFx/SHERLOCK",
    result: "↑ 78% signal accuracy in backtests",
    category: "web-apps",
    palette: 3,
  },
  {
    id: "trustcore",
    name: "TRUSTCORE",
    type: "Smart Contract Escrow",
    description: "Universal escrow with ZK verification and AI proof validation across 6 industries.",
    tags: ["Solidity", "ZK", "React", "Supabase"],
    github: "https://github.com/GoodnessFx/TrustCore",
    result: "↑ $2M+ in escrow transactions",
    category: "web-apps",
    palette: 0,
  },
  {
    id: "mr-money",
    name: "MR. MONEY",
    type: "AI Trading System",
    description: "Institutional-grade AI trading using Claude Computer Use API for visual chart analysis.",
    tags: ["Claude API", "Playwright", "OANDA"],
    github: "https://github.com/GoodnessFx/Mr-Money",
    result: "↑ 34% ROI in paper trading phase",
    category: "web-apps",
    palette: 1,
  },
  {
    id: "anypay",
    name: "ANYPAY",
    type: "Cross-Border Payments",
    description: "Universal value router bridging fiat, crypto, airtime, and mobile money across Africa and Asia.",
    tags: ["React", "Solidity", "Polygon", "Celo"],
    github: "https://github.com/GoodnessFx/AnyPay",
    result: "↑ 11 payment rails integrated",
    category: "web-apps",
    palette: 2,
  },
  {
    id: "oya",
    name: "OYA",
    type: "WhatsApp AI Agent",
    description: "Production-ready WhatsApp AI assistant built with Node.js, TypeScript, and Claude API.",
    tags: ["Node.js", "Claude API", "PostgreSQL", "Redis"],
    github: "https://github.com/GoodnessFx/Oya",
    result: "↑ 5,000+ conversations handled",
    category: "web-apps",
    palette: 3,
  },
  {
    id: "ghost",
    name: "GHOST",
    type: "B2B Sales Agent",
    description: "Autonomous sales agent that prospects, qualifies, and books meetings 24/7.",
    tags: ["Next.js", "Playwright", "BullMQ"],
    github: "https://github.com/GoodnessFx/Ghost",
    result: "↑ 3× meeting rate vs manual outreach",
    category: "web-apps",
    palette: 0,
  },
  {
    id: "shipr",
    name: "SHIPR",
    type: "Backend Generator",
    description: "Zero-backend engine that transforms natural language into production-ready Node.js backends.",
    tags: ["Next.js 15", "GPT-4o", "Prisma"],
    github: "https://github.com/GoodnessFx/Shipr",
    result: "↑ 90% faster backend scaffolding",
    category: "web-apps",
    palette: 1,
  },
  {
    id: "found",
    name: "FOUND",
    type: "AI Outreach Agent",
    description: "AI agent that hunts developer roles in your stack and sends personalized outreach.",
    tags: ["Next.js", "GPT-4o", "Playwright"],
    github: "https://github.com/GoodnessFx/Found",
    result: "↑ 40% reply rate on cold outreach",
    category: "web-apps",
    palette: 2,
  },
  {
    id: "lockin",
    name: "LOCKIN",
    type: "Mobile Accountability App",
    description: "AI-adaptive 97-day mobile growth app with curriculum generation.",
    tags: ["React Native", "Expo", "OpenAI"],
    github: "https://github.com/GoodnessFx/LockInWeb",
    result: "↑ 88% 30-day user retention",
    category: "web-apps",
    palette: 3,
  },
];

export const palettes = [
  { bg: "linear-gradient(145deg, #FBF0EE 0%, #F5D9D3 60%, #ECC5BC 100%)" },
  { bg: "linear-gradient(145deg, #EEF4EF 0%, #D5E5D6 60%, #BFCFC1 100%)" },
  { bg: "linear-gradient(145deg, #FAF4E6 0%, #EDDFB8 60%, #DFC890 100%)" },
  { bg: "linear-gradient(145deg, #E6F2F4 0%, #BDD8DF 60%, #9CC4CC 100%)" },
];
