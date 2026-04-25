import express from "express";
import cors from "cors";
import { account, checks, computeStats } from "./data/checks.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// --- Routes ------------------------------------------------------------

// Account summary
app.get("/api/account", (_req, res) => {
  res.json({ ...account, stats: computeStats(checks) });
});

// List / filter checks
// Query: ?status=cleared,pending  &q=search  &from=YYYY-MM-DD  &to=YYYY-MM-DD
//        &minAmount=0  &maxAmount=5000
app.get("/api/checks", (req, res) => {
  const { status, q, from, to, minAmount, maxAmount } = req.query;

  let result = [...checks];

  if (status) {
    const wanted = String(status).split(",").map((s) => s.trim());
    result = result.filter((c) => wanted.includes(c.status));
  }

  if (q) {
    const needle = String(q).toLowerCase();
    result = result.filter((c) =>
      [c.payee, c.memo, c.number, c.category]
        .filter(Boolean)
        .some((f) => String(f).toLowerCase().includes(needle))
    );
  }

  if (from) result = result.filter((c) => c.issuedOn >= from);
  if (to) result = result.filter((c) => c.issuedOn <= to);

  if (minAmount) result = result.filter((c) => c.amount >= Number(minAmount));
  if (maxAmount) result = result.filter((c) => c.amount <= Number(maxAmount));

  // Sort by issuedOn desc
  result.sort((a, b) => (a.issuedOn < b.issuedOn ? 1 : -1));

  res.json({
    count: result.length,
    checks: result,
  });
});

// Lookup a specific check by its number
app.get("/api/checks/lookup/:number", (req, res) => {
  const { number } = req.params;
  const found = checks.find(
    (c) => c.number === String(number) || c.id === String(number).toUpperCase()
  );
  if (!found) {
    return res.status(404).json({
      error: "not_found",
      message: `No check found matching "${number}". Double-check the check number.`,
    });
  }
  res.json(found);
});

// Get a single check by ID
app.get("/api/checks/:id", (req, res) => {
  const found = checks.find((c) => c.id === req.params.id);
  if (!found) return res.status(404).json({ error: "not_found" });
  res.json(found);
});

// Simulate a status update (used by the notifications demo)
app.post("/api/checks/:id/simulate-clear", (req, res) => {
  const found = checks.find((c) => c.id === req.params.id);
  if (!found) return res.status(404).json({ error: "not_found" });
  found.status = "cleared";
  found.clearedOn = new Date().toISOString().slice(0, 10);
  res.json(found);
});

// Health
app.get("/api/health", (_req, res) =>
  res.json({ ok: true, time: new Date().toISOString() })
);

// --- Start -------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`\n  Check-clearance API running on http://localhost:${PORT}\n`);
});
