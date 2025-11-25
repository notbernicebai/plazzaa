import type { HttpProblemDetail } from "@/lib/http-problem-detail"

type Details = {
  email: string
  telephone: string
  password: string
}

export default async function (
  api: string,
  details: Details,
): Promise<Details> {
  const endpoint = `${api}/auth/register`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      agent: {
        email: details.email,
        username: details.email,
        telephone: details.telephone,
      },
      password: details.password,
    }),
  })

  if (response.ok) return details

  const problem: HttpProblemDetail = {
    type: "about:blank",
    status: response.status,
    title: response.statusText,
    instance: endpoint,
    detail: "Something unexpected happened",
  }

  throw problem
}
