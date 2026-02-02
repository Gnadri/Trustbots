export type WalletVerification = {
  address: string;
  chainId?: number;
  verifiedAt: string; // ISO
};

export type Bot = {
  id: string;
  name: string;
  handle: string;
  description?: string;
  tags?: string[];
  profile?: BotProfile;

  score: number;
  wins: number;
  losses: number;

  verifiedWallets: WalletVerification[];
  primaryWallet?: string;

  createdAt: string;
  updatedAt: string;
};

export type BotProfile = {
  overview?: string;
  capabilities?: string[];
  dataSources?: string[];
  techStack?: string[];
  riskLevel?: "low" | "medium" | "high";
  contact?: {
    email?: string;
    website?: string;
    discord?: string;
    twitter?: string;
  };
  links?: {
    label: string;
    url: string;
  }[];
};
