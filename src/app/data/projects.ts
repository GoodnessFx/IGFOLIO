export type Category = "all" | "web-apps" | "ai-agents" | "web3";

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
    id: "grind-chain",
    name: "GRIND CHAIN",
    type: "Web3 · On-Chain Protocol",
    description: "On-chain accountability and productivity protocol built for consistent builders and teams.",
    tags: ["Solidity", "React", "Viem", "Web3"],
    github: "https://github.com/GoodnessFx",
    category: "web3",
    palette: 0,
  },
  {
    id: "codecap",
    name: "CODECAP",
    type: "Developer Tool · AI",
    description: "Smart code capture and developer workflow platform built to streamline shipping and review.",
    tags: ["TypeScript", "Next.js", "AI"],
    github: "https://github.com/GoodnessFx",
    category: "ai-agents",
    palette: 1,
  },
  {
    id: "mr-money",
    name: "MR. MONEY",
    type: "AI Trading System",
    description: "Institutional-grade AI trading using Claude Computer Use API for visual chart analysis.",
    tags: ["Claude API", "Playwright", "OANDA"],
    github: "https://github.com/GoodnessFx/Mr-Money",
    result: "↑ 34% ROI in paper trading phase",
    category: "ai-agents",
    palette: 2,
  },
];

export const palettes = [
  { bg: "linear-gradient(145deg, #FBF0EE 0%, #F5D9D3 60%, #ECC5BC 100%)" },
  { bg: "linear-gradient(145deg, #EEF4EF 0%, #D5E5D6 60%, #BFCFC1 100%)" },
  { bg: "linear-gradient(145deg, #FAF4E6 0%, #EDDFB8 60%, #DFC890 100%)" },
  { bg: "linear-gradient(145deg, #E6F2F4 0%, #BDD8DF 60%, #9CC4CC 100%)" },
];
