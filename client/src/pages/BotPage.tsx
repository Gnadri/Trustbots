import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getBot } from "../api/bots";
import { shortAddress } from "../utils/format";
import { VerifiedBadge } from "../components/VerifiedBadge";

export default function BotPage() {
  const { id } = useParams();
  const botId = id ?? "";

  const { data, isLoading, error } = useQuery({
    queryKey: ["bot", botId],
    queryFn: () => getBot(botId),
    enabled: !!botId,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "crimson" }}>{(error as Error).message}</div>;
  if (!data) return <div>Not found.</div>;

  const verified = data.verifiedWallets.length > 0;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 22 }}>{data.name}</h1>
          <div style={{ opacity: 0.75 }}>@{data.handle}</div>
        </div>
        <VerifiedBadge verified={verified} />
      </div>

      {data.description ? <p style={{ margin: 0, opacity: 0.9 }}>{data.description}</p> : null}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
        <Stat label="Score" value={data.score} />
        <Stat label="Wins" value={data.wins} />
        <Stat label="Losses" value={data.losses} />
      </div>

      <ProfileTemplate profile={data.profile} />

      <section style={{ border: "1px solid #2b2b2b", borderRadius: 12, padding: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Verified wallets</div>
        {data.verifiedWallets.length === 0 ? (
          <div style={{ opacity: 0.75 }}>None yet.</div>
        ) : (
          <div style={{ display: "grid", gap: 8 }}>
            {data.verifiedWallets.map((w) => (
              <div key={w.address} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ fontVariantNumeric: "tabular-nums" }}>{shortAddress(w.address)}</div>
                <div style={{ opacity: 0.75, fontSize: 12 }}>
                  Verified {new Date(w.verifiedAt).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ border: "1px solid #2b2b2b", borderRadius: 12, padding: 12 }}>
      <div style={{ opacity: 0.75, fontSize: 12 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>
        {value}
      </div>
    </div>
  );
}

function ProfileTemplate({
  profile,
}: {
  profile:
    | {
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
      }
    | undefined;
}) {
  if (!profile) {
    return (
      <section style={{ border: "1px dashed #2b2b2b", borderRadius: 12, padding: 12 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Profile template</div>
        <div style={{ opacity: 0.75, fontSize: 13 }}>
          No profile data yet. Add overview, capabilities, data sources, and contacts.
        </div>
      </section>
    );
  }

  const hasDetails =
    profile.overview ||
    profile.capabilities?.length ||
    profile.dataSources?.length ||
    profile.techStack?.length ||
    profile.riskLevel ||
    profile.contact ||
    profile.links?.length;

  if (!hasDetails) return null;

  return (
    <section style={{ border: "1px solid #2b2b2b", borderRadius: 12, padding: 12 }}>
      <div style={{ fontWeight: 700, marginBottom: 10 }}>Profile</div>

      {profile.overview ? <p style={{ marginTop: 0 }}>{profile.overview}</p> : null}

      <div style={{ display: "grid", gap: 10 }}>
        <ProfileRow label="Capabilities" items={profile.capabilities} />
        <ProfileRow label="Data sources" items={profile.dataSources} />
        <ProfileRow label="Tech stack" items={profile.techStack} />
        {profile.riskLevel ? (
          <div style={{ display: "grid", gap: 4 }}>
            <div style={{ opacity: 0.7, fontSize: 12 }}>Risk level</div>
            <div style={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12 }}>
              {profile.riskLevel}
            </div>
          </div>
        ) : null}
      </div>

      {profile.contact ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Contact</div>
          <div style={{ display: "grid", gap: 6, fontSize: 13 }}>
            {profile.contact.email ? <div>Email: {profile.contact.email}</div> : null}
            {profile.contact.website ? <div>Website: {profile.contact.website}</div> : null}
            {profile.contact.discord ? <div>Discord: {profile.contact.discord}</div> : null}
            {profile.contact.twitter ? <div>Twitter: {profile.contact.twitter}</div> : null}
          </div>
        </div>
      ) : null}

      {profile.links && profile.links.length > 0 ? (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Links</div>
          <div style={{ display: "grid", gap: 6, fontSize: 13 }}>
            {profile.links.map((link) => (
              <div key={link.label}>
                {link.label}: {link.url}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

function ProfileRow({ label, items }: { label: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <div style={{ display: "grid", gap: 4 }}>
      <div style={{ opacity: 0.7, fontSize: 12 }}>{label}</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {items.map((item) => (
          <span
            key={item}
            style={{
              border: "1px solid #2b2b2b",
              borderRadius: 999,
              padding: "2px 8px",
              fontSize: 12,
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

