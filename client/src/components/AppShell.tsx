import { Link, NavLink, Outlet } from "react-router-dom";
import { WalletButton } from "./WalletButton";

export function AppShell() {
  return (
    <div style={{ maxWidth: 1040, margin: "0 auto", padding: 18 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 18,
        }}
      >
        <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>botrev</div>
          <div style={{ fontSize: 12, opacity: 0.7 }}>
            Bot leaderboard + verified wallets
          </div>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <NavLink to="/" end>
            Leaderboard
          </NavLink>
          <NavLink to="/submit">Submit Bot</NavLink>
        </nav>

        <WalletButton />
      </header>

      <main>
        <Outlet />
      </main>

      <footer style={{ marginTop: 28, opacity: 0.7, fontSize: 12 }}>
        © {new Date().getFullYear()} botrev
      </footer>
    </div>
  );
}
