import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";

const databaseUrl = process.env.DATABASE_URL;
const auditPath =
  "/home/ubuntu/client-archive/full-audit/report/enhanced_project_audit.csv";

if (!databaseUrl)
  throw new Error("DATABASE_URL is required to seed the archive inventory.");

function parseCsvLine(line) {
  const cells = [];
  let value = "";
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    if (char === '"' && line[index + 1] === '"') {
      value += '"';
      index += 1;
      continue;
    }
    if (char === '"') {
      quoted = !quoted;
      continue;
    }
    if (char === "," && !quoted) {
      cells.push(value);
      value = "";
      continue;
    }
    value += char;
  }
  cells.push(value);
  return cells;
}

function slugForRoot(root) {
  return `archive-${root
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`.slice(0, 156);
}

const source = await readFile(auditPath, "utf8");
const [headerLine, ...lines] = source.trim().split(/\r?\n/);
const headers = parseCsvLine(headerLine);
const fields = Object.fromEntries(
  headers.map((header, index) => [header, index])
);
const records = lines
  .map(parseCsvLine)
  .filter(cells => cells.length === headers.length)
  .map(cells => ({
    root: cells[fields.root],
    market: cells[fields.market],
    displayName: cells[fields.display_name],
    projectType: cells[fields.project_type],
    readiness: Number(cells[fields.web_readiness_score]) || 0,
    rank: Number(cells[fields.project_rank]) || 999,
  }));

const connection = await mysql.createConnection(databaseUrl);
try {
  await connection.beginTransaction();
  let added = 0;
  let skipped = 0;
  for (const record of records) {
    const [represented] = await connection.execute(
      "SELECT id FROM projects WHERE archiveRoot = ? AND publicationStatus = 'published' LIMIT 1",
      [record.root]
    );
    const [selected] = await connection.execute(
      "SELECT id FROM projects WHERE archiveRoot = ? AND publicationStatus = 'selected' LIMIT 1",
      [record.root]
    );
    if (represented[0] || selected[0]) {
      skipped += 1;
      continue;
    }
    await connection.execute(
      `INSERT INTO projects (slug, title, market, projectType, archiveRoot, sourceProjectReference, evidenceSummary, webReadinessScore, featuredRank, publicationStatus, isFeatured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'selected', false)`,
      [
        slugForRoot(record.root),
        `${record.displayName} Archive Record`,
        record.market,
        record.projectType || "Approved TES archive record",
        record.root,
        `${record.root}|Archive root inventory`,
        "This approved archive-root record is retained for the TES portfolio inventory. Its technical source material remains private until a derivative is independently reviewed, redacted where needed, and published.",
        Math.round(record.readiness),
        record.rank + 100,
      ]
    );
    added += 1;
  }
  await connection.commit();
  console.log(
    JSON.stringify({ auditRoots: records.length, added, skipped }, null, 2)
  );
} catch (error) {
  await connection.rollback();
  throw error;
} finally {
  await connection.end();
}
