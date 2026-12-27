// Rebuilds data.js from the model reports in a checkout of deep-cortex-esg:
//   node tools/build-data.cjs ../deep-cortex-esg/models/Models
const fs = require("fs");
const path = require("path");

const root = process.argv[2];
if (!root) throw new Error("usage: node tools/build-data.cjs <path to models/Models>");

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.name.endsWith("_report.json") ? [full] : [];
  });

const PILLARS = { Environnement: "Environment", Social: "Social", Gouvernance: "Governance" };
const rows = walk(root).map((file) => {
  const report = JSON.parse(fs.readFileSync(file, "utf8").replace(/\bNaN\b|-?Infinity/g, "null"));
  const [pillar, topic] = path.relative(root, file).split(path.sep);
  return {
    pillar: PILLARS[pillar],
    topic: decodeURIComponent(topic).replace(/_/g, " "),
    name: report.target.replace(/_/g, " "),
    r2: report.performance?.R2 ?? null,
  };
});
rows.sort((a, b) => (b.r2 ?? -Infinity) - (a.r2 ?? -Infinity));
fs.writeFileSync(path.join(__dirname, "..", "data.js"), `window.MODELS = ${JSON.stringify(rows, null, 1)};\n`);
console.log(`${rows.length} models`);
