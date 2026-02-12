import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = {
  name: string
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
        agentType: "PLATFORM_USER",
        name: details.name,
        email: details.email,
        username: details.email,
        telephone: details.telephone,
      },
      password: details.password,
    }),
  })

  if (response.ok) return details

  const text = await response.text()

  if (/Email already taken/.test(text) || /409/.test(text)) {
    const problem = ProblemDetail.create({
      status: 409,
      title: "Conflict",
      instance: endpoint,
      detail: `Email already taken`,
    })

    throw problem
  }

  const problem = ProblemDetail.create({
    status: response.status,
    title: response.statusText,
    instance: endpoint,
    detail: "Something unexpected happened",
  })

  throw problem
}
