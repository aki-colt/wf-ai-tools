#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { resolveSkillName, skills } from "./skills/catalog.js";
import { installSkills } from "./skills/install.js";

const help = `WorldFirst Agent Skills

Usage:
  worldfirst-skills list
  worldfirst-skills install [skill ...] [--dir <directory>]
  worldfirst-skills --help
  worldfirst-skills --version

Install all bundled skills by omitting skill names. The default destination is
.agents/skills in the current project. Use --dir to select another skills directory.
`;

async function main(args: string[]): Promise<void> {
  const { positionals: [command, ...names], values } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      dir: { type: "string" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  if (values.help || command === undefined && !values.dir && !values.version) {
    process.stdout.write(help);
    return;
  }
  if (values.version && command === undefined && values.dir === undefined) {
    const { version } = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8")) as {
      version: string;
    };
    console.log(version);
    return;
  }
  if (command === "list" && names.length === 0 && values.dir === undefined && !values.version) {
    for (const skill of skills) console.log(`${skill.name}\t${skill.capability}`);
    return;
  }
  if (command !== "install" || values.version || values.dir === "") {
    throw new Error("Invalid command. Run worldfirst-skills --help for usage.");
  }

  const requested = names.length > 0 ? names : skills.map(({ name }) => name);
  const selected = requested.map((name) => {
    const resolved = resolveSkillName(name);
    if (!resolved) throw new Error(`Unknown skill: ${name}`);
    return resolved;
  });
  const outcomes = await installSkills(selected, values.dir ?? join(process.cwd(), ".agents", "skills"));
  for (const { target, installed } of outcomes) {
    console.log(`${installed ? "Already installed" : "Installed"} ${target}`);
  }
}

try {
  await main(process.argv.slice(2));
} catch (error) {
  console.error(`worldfirst-skills: ${error instanceof Error ? error.message : "unexpected error"}`);
  process.exitCode = 1;
}
