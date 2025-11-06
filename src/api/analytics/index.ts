import mixpanel from "mixpanel-browser";

// TODO: Put the token in the .env file and read from there
mixpanel.init("a6a4c7779dbf73353d5fd916865965e7", {
  debug: true,
  track_pageview: true,
  // record_sessions_percent: 1,
  // record_heatmap_data: true,
  api_host: "https://api-eu.mixpanel.com",
});

console.log("Mixpanel Initialized");

export const analytics = {
  trackEvent(eventName: string, data?: Record<string, any>) {
    mixpanel.track(eventName, data);
  },

  timeEvent(eventName: string) {
    mixpanel.time_event(eventName);
  }
}
