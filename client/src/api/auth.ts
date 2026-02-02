import { api } from "./client";
import type { WalletProof } from "../types/wallet";

const TOKEN_KEY = "botrev_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? "true") === "true";

export async function getNonce(address: string): Promise<{ nonce: string }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 100));
    return { nonce: `nonce_${Math.random().toString(36).slice(2)}` };
  }
  return api.request<{ nonce: string }>(`/auth/nonce?address=${encodeURIComponent(address)}`);
}

export async function verifyWallet(proof: WalletProof): Promise<{ token: string }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    if (!proof.signature) throw new Error("Missing signature");
    return { token: `mock_token_${Math.random().toString(36).slice(2)}` };
  }
  return api.request<{ token: string }>("/auth/verify", { method: "POST", body: proof });
}
