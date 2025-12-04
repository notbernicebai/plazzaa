import React from "react"
import { decodeJwt } from "jose"

type Token = null | string

type C = {
  getToken: () => Token
  setToken: (token: Token) => void
}

const Context = React.createContext<null | C>(null)

export function useToken(): [token: Token, setToken: (token: Token) => void] {
  const context = React.useContext(Context)

  if (context === null) {
    throw new Error("[react provider]: token provider not mounted")
  }

  return [context.getToken(), context.setToken]
}

export function Provider({ children }: React.PropsWithChildren) {
  const [_token, _setToken] = React.useState<Token>(() => {
    return localStorage.getItem("plazzaa:token")
  })

  function setToken(token: Token): void {
    if (token === null) localStorage.removeItem("plazzaa:token")
    else localStorage.setItem("plazzaa:token", token)

    _setToken(token)
  }

  function getToken(): Token {
    if (_token === null) {
      localStorage.removeItem("plazzaa:token")
      return null
    }

    const { exp } = decodeJwt(_token)

    if (exp === undefined) {
      localStorage.removeItem("plazzaa:token")
      return null
    }

    const now = Date.now()

    if (now < exp * 1000) {
      return _token
    }

    localStorage.removeItem("plazzaa:token")
    return null
  }

  return (
    <Context.Provider value={{ getToken, setToken }}>
      {children}
    </Context.Provider>
  )
}
