import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = Record<string, string>

export async function post(
  api: string,
  token: string,
  details: Details,
): Promise<void> {
  const endpoint = `${api}/core/userstores/me`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify({
      userData: serialize(details),
    }),
  })

  if (!response.ok) {
    const problem = ProblemDetail.create({
      status: response.status,
      title: response.statusText,
      instance: endpoint,
      detail: "Something unexpected happened",
    })

    throw problem
  }
}

type Normalized = Readonly<Record<string, string>>
type Serialized = readonly Readonly<Record<"key" | "value", string>>[]

function serialize(record: Normalized): Serialized {
  return Object.entries(record).map(([key, value]) => ({ key, value }))
}
