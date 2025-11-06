import { useEffect, useState } from "react";
import {
  failure,
  pending,
  PendingResult,
  success,
} from "../lib/awaited-result";

export function createRequestHook<T extends unknown[], R>(
  f: (...args: T) => Promise<R>,
): (...args: T) => PendingResult<R, unknown> {
  return function (...args: T): PendingResult<R, unknown> {
    const [model, setModel] = useState<PendingResult<R, unknown>>(pending());

    useEffect(() => {
      f(...args)
        .then((data) => setModel(success(data)))
        .catch((error) => setModel(failure(error)));
    }, []);

    return model;
  };
}
