import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { listBots } from "../api/bots";
import { LeaderboardTable } from "../components/LeaderboardTable";

export default function LeaderboardPage() {
  const nav = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ["bots"],
    queryFn: listBots,
  });

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 22 }}>Leaderboard</h1>
        <span style={{ opacity: 0.75, fontSize: 13 }}>Sorted by score</span>
      </div>

      {isLoading ? <div>Loading…</div> : null}
      {error ? (
        <div style={{ color: "crimson" }}>{(error as Error).message}</div>
      ) : null}

      {data ? (
        <LeaderboardTable
          bots={data}
          onOpen={(bot) => nav(`/bot/${encodeURIComponent(bot.handle)}`)}
        />
      ) : null}
    </div>
  );
}
