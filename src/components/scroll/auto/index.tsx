import { useEffect } from "react"

export function Top() {
  useEffect(() => {
    console.log("[autoscroll]: scrolling to top")
    scrollTo(0, 0)
  }, [])
  return null
}
