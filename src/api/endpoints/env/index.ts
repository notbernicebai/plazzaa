import Zod from "zod"
import type { Env } from "@/types/env"

export async function fetchEnv(): Promise<Env> {
  const path = `/env/prod/.env`
  const headers = { Accept: "text/plain" }

  const response = await fetch(path, { headers })

  if (!response.ok) throw response

  const text = await response.text()
  const record = extract(text)
  const parsed = Schema.parse(record)

  return parsed
}

function extract(value: unknown): Record<string, string> {
  const envString = Zod.string().parse(value)

  const variableDeclaration =
    /^\s*(?<key>[\w]*?)\s*=\s*(?<quote>['"]?)(?<value>[^'"]*?)\k<quote>\s*$/gm

  const parsed: Record<string, string> = {}

  for (const match of envString.matchAll(variableDeclaration)) {
    const { key, value } = Zod.object({
      key: Zod.string(),
      value: Zod.string(),
    }).parse(match.groups)

    parsed[key] = value
  }

  return parsed
}

const Schema = Zod.object({
  API_URL: Zod.string(),
  APP_ROOT: Zod.string(),
})
