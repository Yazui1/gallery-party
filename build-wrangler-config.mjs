import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import mustache from "mustache";

const rootDir = process.cwd();
const envPath = path.join(rootDir, ".env");
const templatePath = path.join(rootDir, "wrangler.toml.template");
const outputPath = path.join(rootDir, "wrangler.toml");

dotenv.config({ path: envPath, quiet: true });

const template = fs.readFileSync(templatePath, "utf8");
const rendered = mustache.render(template, process.env, {}, { escape: (v) => v });

fs.writeFileSync(
  outputPath,
  rendered,
  "utf8"
);
