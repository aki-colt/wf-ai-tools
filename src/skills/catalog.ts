export const skills = [
  { name: "wf-api-integration-classic", capability: "Classic API integration" },
  { name: "wf-api-integration-enhanced", capability: "Enhanced API integration" },
  { name: "wf-api-integration-pipeline", capability: "Sandbox-to-production workflow (requires the worldfirst CLI)" },
] as const;

export type SkillName = typeof skills[number]["name"];

const legacySkillNames = new Map<string, SkillName>([
  ["wf-api-integration", "wf-api-integration-classic"],
  ["wf-api-integration-upgrade", "wf-api-integration-enhanced"],
]);

export function isSkillName(value: string): value is SkillName {
  return skills.some(({ name }) => value === name);
}

export function resolveSkillName(value: string): SkillName | undefined {
  return isSkillName(value) ? value : legacySkillNames.get(value);
}
