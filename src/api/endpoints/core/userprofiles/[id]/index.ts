import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = Readonly<{
  name: string
  email: string
}>

export default async function (
  api: string,
  token: string,
  id: string,
  details: Details,
): Promise<void> {
  const endpoint = `${api}/core/userprofiles/${id}`

  const response = await fetch(endpoint, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: details.name,
      email: details.email,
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
