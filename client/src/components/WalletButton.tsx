import { useState } from "react";
import { useWallet } from "../hooks/useWallet";
import { getNonce, verifyWallet, setToken } from "../api/auth";
import { shortAddress } from "../utils/format";

export function WalletButton() {
  const { state, isConnected, connect, disconnect, signMessage } = useWallet();
  const [verifying, setVerifying] = useState(false);
  const [lastError, setLastError] = useState<string | null>(null);

  async function onVerify() {
    if (!state.address) return;
    setLastError(null);
    setVerifying(true);

    try {
      const { nonce } = await getNonce(state.address);
      const message = `botrev wallet verification\naddress=${state.address}\nnonce=${nonce}\nissuedAt=${new Date().toISOString()}`;

      const signature = await signMessage(message);
      const { token } = await verifyWallet({
        address: state.address,
        message,
        signature,
        chainId: state.chainId,
      });

      setToken(token);
      alert("Wallet verified (token stored).");
    } catch (e) {
      setLastError(e instanceof Error ? e.message : "Verification failed");
    } finally {
      setVerifying(false);
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {!isConnected ? (
        <button onClick={connect} disabled={state.status === "connecting"}>
          {state.status === "connecting" ? "Connecting…" : "Connect Wallet"}
        </button>
      ) : (
        <>
          <span style={{ fontSize: 13, opacity: 0.9 }}>{shortAddress(state.address)}</span>
          <button onClick={onVerify} disabled={verifying}>
            {verifying ? "Verifying…" : "Verify Wallet"}
          </button>
          <button onClick={disconnect} style={{ opacity: 0.85 }}>
            Disconnect
          </button>
        </>
      )}

      {lastError ? <span style={{ color: "crimson", fontSize: 12 }}>{lastError}</span> : null}
    </div>
  );
}
