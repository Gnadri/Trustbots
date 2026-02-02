export type WalletState = {
  status: "disconnected" | "connecting" | "connected";
  address?: string;
  chainId?: number;
};

export type WalletProof = {
  address: string;
  message: string;
  signature: string;
  chainId?: number;
};
