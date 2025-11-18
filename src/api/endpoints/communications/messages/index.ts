import { ApiError } from "@/lib/errors/api"

type Details = Readonly<{
  text: string
  about: string
  recipients: readonly string[]
}>

export async function sendEmail(api: string, details: Details): Promise<void> {
  const endpoint = `${api}/communication/messages`
  const method = "POST"
  const headers = { "Content-Type": "application/json" }
  const body = JSON.stringify({
    text: details.text,
    about: details.about,
    recipients: details.recipients.map((email) => ({
      id: crypto.randomUUID(),
      email,
    })),
    ccRecipients: [],
    deliveryChannels: ["EMAIL"],
    schedule: {
      repeatCount: 1,
      repeatFrequency: "NONE",
      startDate: new Date().toISOString().split(".")[0],
    },
  })

  const config = { method, body, headers }
  const response = await fetch(endpoint, config)

  if (!response.ok) {
    const json = await response.json()
    throw new ApiError(response.status, response.statusText, json)
  }
}
