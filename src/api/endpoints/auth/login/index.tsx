import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = {
  email: string
  password: string
}

export default async function (
  api: string,
  details: Details,
): Promise<Details> {
  const endpoint = `${api}/auth/login`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      usernameOrEmail: details.email,
      password: details.password,
    }),
  })

  if (response.ok) return details

  const problem = ProblemDetail.create({
    status: response.status,
    title: response.statusText,
    instance: endpoint,
    detail: "Something unexpected happened",
  })

  throw problem
}
