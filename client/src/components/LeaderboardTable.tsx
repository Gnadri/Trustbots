import type { Bot } from "../types/bot";
import { VerifiedBadge } from "./VerifiedBadge";

export function LeaderboardTable({
  bots,
  onOpen,
}: {
  bots: Bot[];
  onOpen: (bot: Bot) => void;
}) {
  return (
    <div style={{ border: "1px solid #2b2b2b", borderRadius: 12, overflow: "hidden" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "60px 1fr 130px 90px 90px 120px",
          padding: 12,
          fontWeight: 600,
        }}
      >
        <div>#</div>
        <div>Bot</div>
        <div>Score</div>
        <div>Wins</div>
        <div>Losses</div>
        <div>Status</div>
      </div>

      {bots.map((b, idx) => {
        const verified = b.verifiedWallets.length > 0;
        return (
          <button
            key={b.id}
            onClick={() => onOpen(b)}
            style={{
              width: "100%",
              textAlign: "left",
              display: "grid",
              gridTemplateColumns: "60px 1fr 130px 90px 90px 120px",
              padding: 12,
              borderTop: "1px solid #2b2b2b",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <div style={{ opacity: 0.8 }}>{idx + 1}</div>
            <div>
              <div style={{ fontWeight: 600 }}>{b.name}</div>
              <div style={{ fontSize: 12, opacity: 0.75 }}>@{b.handle}</div>
            </div>
            <div style={{ fontVariantNumeric: "tabular-nums" }}>{b.score}</div>
            <div style={{ fontVariantNumeric: "tabular-nums" }}>{b.wins}</div>
            <div style={{ fontVariantNumeric: "tabular-nums" }}>{b.losses}</div>
            <div>
              <VerifiedBadge verified={verified} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
