import zod from "zod/v3";

export function parseEnvironmentString(value: unknown): Record<string, string> {
  const envString = zod.string().parse(value);

  const variableDeclaration =
    /^\s*(?<key>[\w]*?)\s*=\s*(?<quote>['"]?)(?<value>[^'"]*?)\k<quote>\s*$/gm;

  const parsed: Record<string, string> = {};

  for (const match of envString.matchAll(variableDeclaration)) {
    const { key, value } = zod
      .object({ key: zod.string(), value: zod.string() })
      .parse(match.groups);

    parsed[key] = value;
  }

  return parsed;
}
