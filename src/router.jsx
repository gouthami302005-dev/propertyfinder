import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const RouterContext = createContext(null)

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart] = raw.split('?')
  const path = pathPart || '/'
  const query = Object.fromEntries(new URLSearchParams(queryPart || ''))
  return { path, query }
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(parseHash)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash())
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((to) => {
    const target = to || '/'
    if (window.location.hash.replace(/^#/, '') === target) {
      setRoute(parseHash())
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }
    window.location.hash = target
  }, [])

  return (
    <RouterContext.Provider value={{ ...route, navigate }}>
      {children}
    </RouterContext.Provider>
  )
}

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used within RouterProvider')
  return context
}

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter()

  const handleClick = (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
      return
    }
    event.preventDefault()
    if (onClick) onClick(event)
    navigate(to)
  }

  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
