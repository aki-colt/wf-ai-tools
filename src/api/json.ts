// Preserve integral JSON wire values larger than Number.MAX_SAFE_INTEGER.
const exactJson = JSON as unknown as {
  rawJSON(value: string): unknown;
  parse(value: string, reviver: (key: string, value: unknown, context: { source?: string }) => unknown): unknown;
};

export function formatJson(value: object): string {
  return JSON.stringify(value, (_key: string, field: unknown) => {
    if (typeof field === "bigint") return exactJson.rawJSON(field.toString());
    if (typeof field === "number" && (!Number.isFinite(field)
      || (Number.isInteger(field) && !Number.isSafeInteger(field)))) {
      throw new TypeError("Use bigint for JSON integers outside the safe number range");
    }
    return field;
  });
}

export function parseJsonObject(value: string): object {
  const result: unknown = exactJson.parse(value, (_key, field, context) => {
    if (typeof field === "number" && Number.isInteger(field) && !Number.isSafeInteger(field)) {
      const source = context.source;
      if (source !== undefined && /^-?\d+$/.test(source)) return BigInt(source);
    }
    return field;
  });
  if (typeof result !== "object" || result === null || Array.isArray(result)) {
    throw new SyntaxError("Expected a WorldFirst JSON object");
  }
  return result;
}
