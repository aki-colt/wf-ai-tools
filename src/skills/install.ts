import { cp, lstat, mkdir, mkdtemp, readFile, readdir, rename, rm } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isSkillName } from "./catalog.js";
import type { SkillName } from "./catalog.js";

const bundledSkills = fileURLToPath(new URL("../../skills/", import.meta.url));

function isMissing(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === "ENOENT";
}

async function sameTree(source: string, target: string): Promise<boolean> {
  const sourceEntries = await readdir(source, { withFileTypes: true });
  const targetEntries = new Map(
    (await readdir(target, { withFileTypes: true })).map((entry) => [entry.name, entry]),
  );
  if (targetEntries.size !== sourceEntries.length) return false;

  for (const sourceEntry of sourceEntries) {
    const targetEntry = targetEntries.get(sourceEntry.name);
    if (!targetEntry || sourceEntry.isDirectory() !== targetEntry.isDirectory()
      || sourceEntry.isFile() !== targetEntry.isFile()) {
      return false;
    }
    const sourcePath = join(source, sourceEntry.name);
    const targetPath = join(target, targetEntry.name);
    if (sourceEntry.isDirectory()) {
      if (!await sameTree(sourcePath, targetPath)) return false;
    } else if (sourceEntry.isFile()) {
      const [left, right] = await Promise.all([readFile(sourcePath), readFile(targetPath)]);
      if (!left.equals(right)) return false;
    } else {
      return false;
    }
  }
  return true;
}

async function alreadyInstalled(source: string, target: string): Promise<boolean> {
  const entry = await lstat(target).catch((error: unknown) => {
    if (isMissing(error)) return undefined;
    throw error;
  });
  if (entry === undefined) return false;
  if (entry.isDirectory() && await sameTree(source, target)) return true;
  throw new Error(`Skill destination already exists with different contents: ${target}`);
}

export async function installSkills(names: readonly SkillName[], directory: string) {
  if (names.some((name) => !isSkillName(name))) throw new TypeError("Unknown WorldFirst skill");
  const root = resolve(directory);
  const results = await Promise.all([...new Set(names)].map(async (name) => {
    const source = join(bundledSkills, name);
    const target = join(root, name);
    const installed = await alreadyInstalled(source, target);
    return { name, source, target, installed };
  }));
  if (results.every(({ installed }) => installed)) return results;

  await mkdir(root, { recursive: true });
  const staging = await mkdtemp(join(root, ".worldfirst-skills-"));
  try {
    for (const { name, source, target, installed } of results) {
      if (installed) continue;
      const stagedSkill = join(staging, name);
      await cp(source, stagedSkill, { recursive: true, force: false, errorOnExist: true });
      if (await alreadyInstalled(source, target)) continue;
      try {
        await rename(stagedSkill, target);
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if ((code !== "EEXIST" && code !== "ENOTEMPTY") || !await alreadyInstalled(source, target)) {
          throw error;
        }
      }
    }
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
  return results;
}
