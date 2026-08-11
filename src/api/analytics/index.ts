import mixpanel from "mixpanel-browser"

const regex = /^.*plazzaa.com$/gm
const isProd = regex.test(window.location.origin)

const TOKEN_PROD = "bc41bd934d0de20c7ced35d65ffa12f3"
const TOKEN_DEV = "a6a4c7779dbf73353d5fd916865965e7"
const TOKEN = isProd ? TOKEN_PROD : TOKEN_DEV

mixpanel.init(TOKEN, {
  debug: true,
  track_pageview: true,
  api_host: "https://api-eu.mixpanel.com",
})

export const analytics = {
  track: mixpanel.track.bind(mixpanel),
  timeEvent: mixpanel.time_event.bind(mixpanel),
}
