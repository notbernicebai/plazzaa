import * as ProblemDetail from "@/lib/http-problem-detail"

type Details = {
  email: string
  otp: string
  password: string
}

export default async function (api: string, details: Details): Promise<void> {
  const endpoint = `${api}/auth/resetpassword`

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      usernameOrEmail: details.email,
      otpCode: details.otp,
      newPassword: details.password,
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
