import { useCallback, useMemo, useState } from "react";
import type { WalletState } from "../types/wallet";

// Minimal demo wallet: user pastes an address.
// Replace later with wagmi / WalletConnect / Coinbase SDK etc.
export function useWallet() {
  const [state, setState] = useState<WalletState>({ status: "disconnected" });

  const connect = useCallback(async () => {
    setState({ status: "connecting" });
    await new Promise((r) => setTimeout(r, 200));
    const address = prompt("Paste wallet address (mock connect):")?.trim();
    if (!address) {
      setState({ status: "disconnected" });
      return;
    }
    setState({ status: "connected", address, chainId: 1 });
  }, []);

  const disconnect = useCallback(() => {
    setState({ status: "disconnected" });
  }, []);

  // Placeholder signer: in a real wallet, you'd call signMessage(message)
  const signMessage = useCallback(async (message: string) => {
    const sig = prompt(`Mock signature for message:\n\n${message}\n\nPaste any text:`)?.trim();
    if (!sig) throw new Error("Signature cancelled");
    return sig;
  }, []);

  const isConnected = useMemo(
    () => state.status === "connected" && !!state.address,
    [state.status, state.address]
  );

  return { state, isConnected, connect, disconnect, signMessage };
}
