#!/usr/bin/env node

import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const readJson = async (relativePath) =>
  JSON.parse(await readFile(path.join(root, relativePath), "utf8"));

const manifest = await readJson(".cursor-plugin/plugin.json");
const mcp = await readJson("mcp.json");

assert.match(manifest.name, /^[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?$/);
assert.equal(manifest.name, "openbelt");
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert.equal(manifest.license, "MIT");
assert.equal(manifest.mcpServers, "mcp.json");
assert.equal(mcp.mcpServers.openbelt.url, "https://openbelt.com/mcp");
assert.deepEqual(Object.keys(mcp.mcpServers), ["openbelt"]);

for (const referencedPath of [
  manifest.logo,
  manifest.mcpServers,
  manifest.skills,
  manifest.commands,
]) {
  assert.equal(path.isAbsolute(referencedPath), false, `${referencedPath} must be relative`);
  assert.equal(
    referencedPath.split(path.sep).includes(".."),
    false,
    `${referencedPath} escapes root`,
  );
  await access(path.join(root, referencedPath));
}

for (const relativePath of [
  "skills/using-openbelt/SKILL.md",
  "commands/openbelt-setup.md",
]) {
  const content = await readFile(path.join(root, relativePath), "utf8");
  assert.match(content, /^---\n[\s\S]+?\n---\n/);
  assert.match(content, /\nname: [a-z0-9-]+\n/);
  assert.match(content, /\ndescription: .+\n/);
}

assert.equal((await stat(path.join(root, "assets/openbelt-icon.png"))).isFile(), true);

console.log("OpenBelt Cursor plugin validation passed.");
