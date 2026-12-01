import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { apiOperations, webhookOperations } from "../dist/index.js";
import { skills } from "../dist/skills/catalog.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const skillsRoot = join(root, "skills");
const cli = join(root, "dist", "cli.js");
const versions = {
  "wf-api-integration": "classic",
  "wf-api-integration-upgrade": "enhanced",
} as const;

function runCli(cwd: string, ...args: string[]) {
  return spawnSync(process.execPath, [cli, ...args], { cwd, encoding: "utf8" });
}

async function markdownFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths = await Promise.all(entries.map((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    assert(entry.isFile() && path.endsWith(".md"), `Unexpected skill resource: ${path}`);
    return [path];
  }));
  return paths.flat();
}

test("bundled entry points resolve their documentation and match the TypeScript operation registry", async () => {
  const expectedPosts: Record<string, string> = {};
  const expectedWebhooks: string[] = [];
  for (const { name } of skills) {
    const directory = join(skillsRoot, name);
    const entry = await readFile(join(directory, "SKILL.md"), "utf8");
    assert(entry.startsWith(`---\nname: ${name}\ndescription:`));

    for (const path of await markdownFiles(directory)) {
      const source = await readFile(path, "utf8");
      for (const match of source.matchAll(/\]\(([^)\s]+)\)/g)) {
        const target = match[1]!.split("#")[0]!;
        if (!target || /^\w+:/.test(target)) continue;
        assert(existsSync(resolve(dirname(path), target)), `${path} links to missing ${target}`);
      }

      if (basename(path) !== "GUIDE.md" || name === "wf-api-integration-pipeline") continue;
      const slug = relative(join(directory, "references"), dirname(path)).split(sep).join("/");
      const id = `${versions[name]}/${slug}`;
      const route = source.match(/\bPOST (\/(?:api\/open\/v1|amsin\/api\/v1\/business)\/[A-Za-z0-9/]+)/)?.[1];
      if (route) expectedPosts[id] = route;
      else if (basename(dirname(path)).startsWith("notify-")) expectedWebhooks.push(id);
      else assert.match(source, /GET \/api\/open\/v1\/oauth\/authorize/);
    }
  }
  assert.deepEqual(apiOperations, expectedPosts);
  assert.deepEqual([...webhookOperations].sort(), expectedWebhooks.sort());
});

test("CLI installs all skills into a project, supports a custom directory and preserves local changes", async (t) => {
  const project = await mkdtemp(join(root, "dist", "install-test-"));
  t.after(() => rm(project, { recursive: true, force: true }));

  const list = runCli(project, "list");
  assert.equal(list.status, 0, list.stderr);
  for (const { name } of skills) assert(list.stdout.includes(name));

  const initial = runCli(project, "install");
  assert.equal(initial.status, 0, initial.stderr);
  for (const { name } of skills) {
    const entryPath = join(".agents", "skills", name, "SKILL.md");
    assert.deepEqual(await readFile(join(project, entryPath)), await readFile(join(skillsRoot, name, "SKILL.md")));
  }
  const again = runCli(project, "install");
  assert.equal(again.status, 0, again.stderr);
  assert.equal(again.stdout.match(/Already installed/g)?.length, skills.length);

  const selected = runCli(project, "install", "wf-api-integration-upgrade", "--dir", ".claude/skills");
  assert.equal(selected.status, 0, selected.stderr);
  assert.deepEqual(await readdir(join(project, ".claude", "skills")), ["wf-api-integration-upgrade"]);

  const conflict = join(project, "existing", "wf-api-integration");
  await mkdir(conflict, { recursive: true });
  await writeFile(join(conflict, "SKILL.md"), "local content");
  const rejected = runCli(project, "install", "--dir", "existing");
  assert.equal(rejected.status, 1);
  assert.match(rejected.stderr, /already exists with different contents/);
  assert.equal(await readFile(join(conflict, "SKILL.md"), "utf8"), "local content");
  assert.deepEqual(await readdir(dirname(conflict)), ["wf-api-integration"]);
});
