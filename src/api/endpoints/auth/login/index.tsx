import { LoginResponse } from "@/api/schema"
import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = {
  email: string
  password: string
}

export default async function (api: string, details: Details): Promise<string> {
  const endpoint = `${api}/auth/login`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      usernameOrEmail: details.email,
      password: details.password,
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

  try {
    const json = await response.json()
    const { data } = LoginResponse.parse(json)
    return data.accessToken
  } catch (error) {
    const message = "Validation error at /auth/login"
    throw new Error(message, { cause: error })
  }
}
