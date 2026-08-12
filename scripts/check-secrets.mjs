import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const listed = spawnSync(
  "git",
  [
    "-c",
    `safe.directory=${rootDir.replaceAll("\\", "/")}`,
    "ls-files",
    "--cached",
    "--others",
    "--exclude-standard",
    "-z",
  ],
  { cwd: rootDir, encoding: "utf8" },
);

if (listed.status !== 0) {
  process.stderr.write(listed.stderr);
  process.exit(listed.status ?? 1);
}

const files = listed.stdout.split("\0").filter(Boolean);
const findings = [];
const tokenPatterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["AWS access key", /AKIA[0-9A-Z]{16}/],
  ["GitHub token", /gh[pousr]_[A-Za-z0-9_]{20,}/],
  ["Slack token", /xox[baprs]-[A-Za-z0-9-]{10,}/],
];
const assignmentPattern =
  /(?:api[_-]?key|secret|token|password|client[_-]?secret)\s*[:=]\s*["']([^"']*)["']/gi;
const allowedValues = /^(?:|your[-_]|example|sample|placeholder|changeme|xxx)/i;

for (const relativePath of files) {
  const fullPath = path.join(rootDir, relativePath);
  const buffer = fs.readFileSync(fullPath);
  if (buffer.includes(0)) continue;

  const content = buffer.toString("utf8");
  for (const [label, pattern] of tokenPatterns) {
    if (pattern.test(content)) findings.push(`${relativePath}: possible ${label}`);
  }

  for (const match of content.matchAll(assignmentPattern)) {
    if (!allowedValues.test(match[1])) {
      findings.push(`${relativePath}: possible credential assignment`);
    }
  }
}

if (findings.length > 0) {
  console.error("Potential secrets detected:");
  for (const finding of findings) console.error(`- ${finding}`);
  process.exit(1);
}

console.log(`Secret check passed (${files.length} files).`);
