import { createContext, useContext, useEffect } from 'react'

const ModeContext = createContext()

export function ModeProvider({ children }) {
  useEffect(() => {
    document.documentElement.setAttribute('data-mode', 'expert')
  }, [])

  return (
    <ModeContext.Provider value={{ mode: 'expert', toggleMode: () => {}, isExpert: false }}>
      {children}
    </ModeContext.Provider>
  )
}

export const useMode = () => useContext(ModeContext)
