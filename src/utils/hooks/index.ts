import { useEffect, useState } from "react"

import { failure, pending, success, type RemoteData } from "@/lib/remote-data"
import { analytics } from "@/api/analytics"

type F<Args extends unknown[], Value> = (...args: Args) => Value

export function createHookRemoteData<
  Args extends unknown[],
  RemoteError,
  RemoteValue,
>(
  f: F<Args, Promise<RemoteValue>>,
): F<Args, RemoteData<RemoteError, RemoteValue>> {
  return function (...args: Args): RemoteData<RemoteError, RemoteValue> {
    const [remoteData, setRemoteData] =
      useState<RemoteData<RemoteError, RemoteValue>>(pending)

    useEffect(() => {
      let aborted = false

      f(...args)
        .then((value) => {
          if (aborted) {
            return
          }

          setRemoteData(success(value))
        })
        .catch((error) => {
          if (aborted) {
            return
          }

          setRemoteData(failure(error))
        })

      return () => {
        aborted = true
      }
    }, args)

    return remoteData
  }
}

//============= Update this code smell ===============//
export function useDebounce(
  fn: (...args: unknown[]) => void,
  dependencyValue: string,
  delayMs: number = 1000,
) {
  useEffect(() => {
    const timerId = setTimeout(() => fn(), delayMs)

    return () => {
      clearTimeout(timerId)
    }
  }, [dependencyValue]);
}
//====================================================//

// TODO: Not a hook actually, to be moved from here
export function useTrackSessionDuration() {
  useEffect(() => {
    const sessionTime = 1000 * 70;
    analytics.timeEvent("Active Guest Session")
    setTimeout(() => analytics.trackEvent("Active Guest Session"), sessionTime);
  }, [])
}
