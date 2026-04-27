import mixpanel from "mixpanel-browser"

// if (import.meta.env.PROD) {
if (true) {
  mixpanel.init("a6a4c7779dbf73353d5fd916865965e7", {
    debug: true,
    track_pageview: true,
    api_host: "https://api-eu.mixpanel.com",
  })
}

export const analytics = {
  trackEvent(eventName: string, data?: Record<string, any>) {
    if (import.meta.env.PROD) {
      console.log(`[mixpanel]: tracking event ${eventName}`)
      mixpanel.track(eventName, data)
    }
  },

  timeEvent(eventName: string) {
    if (import.meta.env.PROD) {
      console.log(`[mixpanel]: timing event ${eventName}`)
      mixpanel.time_event(eventName)
    }
  },
}
