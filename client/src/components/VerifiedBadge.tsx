export function VerifiedBadge({ verified }: { verified: boolean }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "2px 8px",
        borderRadius: 999,
        border: "1px solid #2b2b2b",
        fontSize: 12,
        opacity: verified ? 1 : 0.6,
      }}
      title={verified ? "Wallet verified" : "No verified wallet"}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          background: verified ? "#22c55e" : "#a3a3a3",
          display: "inline-block",
        }}
      />
      {verified ? "Verified" : "Unverified"}
    </span>
  );
}
