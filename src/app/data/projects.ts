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
    id: "grind",
    name: "Grind",
    type: "Web App · Productivity",
    description: "Focused execution and daily grind tracker built in TypeScript for consistent builders and high-output teams.",
    tags: ["TypeScript", "React", "Web App"],
    live: "https://grind.pxxl.pro",
    github: "https://github.com/GoodnessFx/Grind",
    category: "web-apps",
    palette: 0,
  },
  {
    id: "chaincodecamp",
    name: "ChainCodeCamp",
    type: "Web3 · Education",
    description: "Interactive Web3 and smart contract learning hub helping developers ship on-chain faster.",
    tags: ["Web3", "Smart Contracts", "Frontend"],
    live: "https://chain-code-camp.vercel.app",
    github: "https://github.com/GoodnessFx/ChainCodeCamp",
    category: "web3",
    palette: 1,
  },
  {
    id: "mr-money",
    name: "Mr. Money",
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
