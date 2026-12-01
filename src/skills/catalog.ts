export const skills = [
  { name: "wf-api-integration", capability: "Classic API integration" },
  { name: "wf-api-integration-upgrade", capability: "Enhanced API integration" },
  { name: "wf-api-integration-pipeline", capability: "Sandbox-to-production workflow (requires the worldfirst CLI)" },
] as const;

export type SkillName = typeof skills[number]["name"];

export function isSkillName(value: string): value is SkillName {
  return skills.some(({ name }) => value === name);
}
