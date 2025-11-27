import * as ProblemDetail from "@/lib/http-problem-detail"

export default async function (api: string, token: string): Promise<void> {
  const endpoint = `${api}/auth/logout`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({}),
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
