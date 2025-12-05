export type RemoteInitial = Readonly<{ tag: "RemoteInitial" }>
export type RemotePending = Readonly<{ tag: "RemotePending" }>
export type RemoteFailure<RemoteError> = Readonly<{
  tag: "RemoteFailure"
  error: RemoteError
}>
export type RemoteSuccess<RemoteValue> = Readonly<{
  tag: "RemoteSuccess"
  value: RemoteValue
}>

export type RemoteData<RemoteError, RemoteValue> =
  | RemoteInitial
  | RemotePending
  | RemoteFailure<RemoteError>
  | RemoteSuccess<RemoteValue>

export const failure = <E = never, A = never>(error: E): RemoteData<E, A> => ({
  tag: "RemoteFailure",
  error,
})

export const success = <E = never, A = never>(value: A): RemoteData<E, A> => ({
  tag: "RemoteSuccess",
  value,
})

export const pending: RemoteData<never, never> = {
  tag: "RemotePending",
}

export const initial: RemoteData<never, never> = {
  tag: "RemoteInitial",
}

export const isFailure = <E>(
  data: RemoteData<E, unknown>,
): data is RemoteFailure<E> => data.tag === "RemoteFailure"

export const isPending = (
  data: RemoteData<unknown, unknown>,
): data is RemotePending => data.tag === "RemotePending"

export const isSuccess = <A>(
  data: RemoteData<unknown, A>,
): data is RemoteSuccess<A> => data.tag === "RemoteSuccess"

export const isInitial = (
  data: RemoteData<unknown, unknown>,
): data is RemoteInitial => data.tag === "RemoteInitial"

export const of = <E, A>(value: A): RemoteData<E, A> => {
  return success(value)
}

export const bind = <E1, E2, A, B>(
  fa: RemoteData<E1, A>,
  aFb: (a: A) => RemoteData<E2, B>,
): RemoteData<E1 | E2, B> => {
  switch (fa.tag) {
    case "RemoteInitial":
      return fa
    case "RemotePending":
      return fa
    case "RemoteFailure":
      return fa
    case "RemoteSuccess":
      return aFb(fa.value)
  }
}

export const map = <E, A, B>(
  fa: RemoteData<E, A>,
  f: (a: A) => B,
): RemoteData<E, B> => {
  if (isSuccess(fa)) return success(f(fa.value))
  return fa
}

export const fold = <E, A, B>(
  ma: RemoteData<E, A>,
  f: {
    onInitial: () => B
    onPending: () => B
    onFailure: (error: E) => B
    onSuccess: (value: A) => B
  },
): B => {
  switch (ma.tag) {
    case "RemoteInitial": {
      return f.onInitial()
    }

    case "RemotePending": {
      return f.onPending()
    }

    case "RemoteFailure": {
      return f.onFailure(ma.error)
    }

    case "RemoteSuccess": {
      return f.onSuccess(ma.value)
    }
  }
}

export const fold3 = <E, A, R>(
  fa: RemoteData<E, A>,
  f: {
    onNone: () => R
    onFailure: (e: E) => R
    onSuccess: (a: A) => R
  },
) => fold(fa, { ...f, onPending: f.onNone, onInitial: f.onNone })

export const fold3Unsafe = <E, A, R>(
  fa: RemoteData<E, A>,
  f: {
    onNone: () => R
    onSuccess: (a: A) => R
  },
) =>
  fold(fa, {
    onPending: f.onNone,
    onInitial: f.onNone,
    onSuccess: f.onSuccess,
    onFailure: (error) => {
      throw error
    },
  })

export function unwrap<E, A>(data: RemoteData<E, A>): A {
  return fold(data, {
    onInitial: () => {
      const message = "[remote data]: unwrapped initial"
      throw new Error(message)
    },
    onPending: () => {
      const message = "[remote data]: unwrapped pending"
      throw new Error(message)
    },
    onFailure: (error) => {
      throw error
    },
    onSuccess: (data) => data,
  })
}
