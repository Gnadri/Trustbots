import { useState } from "react";
import { submitBot } from "../api/bots";

export default function SubmitBotPage() {
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("security, bughunting");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    setBusy(true);

    try {
      const result = await submitBot({
        name: name.trim(),
        handle: handle.trim(),
        description: description.trim() || undefined,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      });
      setMsg(`Submitted! Bot id: ${result.id}`);
      setName("");
      setHandle("");
      setDescription("");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ marginTop: 0, fontSize: 22 }}>Submit a bot</h1>
      <p style={{ opacity: 0.75, marginTop: 6 }}>
        This is the public submission form. Later you can require a verified wallet token to submit/claim.
      </p>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 10 }}>
        <label>
          <div style={{ fontSize: 12, opacity: 0.75 }}>Name</div>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label>
          <div style={{ fontSize: 12, opacity: 0.75 }}>Handle</div>
          <input value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="moltbot" required />
        </label>

        <label>
          <div style={{ fontSize: 12, opacity: 0.75 }}>Description</div>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </label>

        <label>
          <div style={{ fontSize: 12, opacity: 0.75 }}>Tags (comma separated)</div>
          <input value={tags} onChange={(e) => setTags(e.target.value)} />
        </label>

        <button disabled={busy}>{busy ? "Submitting…" : "Submit"}</button>

        {msg ? <div style={{ opacity: 0.9 }}>{msg}</div> : null}
      </form>
    </div>
  );
}
