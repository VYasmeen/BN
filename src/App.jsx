import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Contributors from './pages/Contributors'
import Directory from './pages/Directory'
import EducationHub from './pages/EducationHub'
import Home from './pages/Home'
import Search from './pages/Search'
import UserProfile from './pages/UserProfile'
import Admin from './pages/Admin'

const NAV_ITEMS = [
  { page: 'home', label: 'Home' },
  { page: 'education', label: 'Learn' },
  { page: 'directory', label: 'Support' },
  { page: 'search', label: 'Search' },
  { page: 'contributors', label: 'Contribute' }
]

function NavigationButton({ page, currentPage, onNavigate, children }) {
  const active = page === currentPage

  return (
    <button
      type="button"
      onClick={() => onNavigate(page)}
      aria-current={active ? 'page' : undefined}
      className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
        active
          ? 'bg-olive-100 text-olive-900'
          : 'text-olive-800 hover:bg-white/80 hover:text-olive-900'
      }`}
    >
      {children}
    </button>
  )
}

function App() {
  const [page, setPage] = useState('home')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(supabase))

  useEffect(() => {
    if (!supabase) return

    checkUser()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
    })

    return () => subscription?.unsubscribe()
  }, [])

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    } catch (error) {
      console.error('Error checking user:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fbf9f4]">
        <p className="text-olive-900">Loading Bloom NOW...</p>
      </div>
    )
  }

  return (
    <div>
      <nav className="sticky top-0 z-40 border-b border-olive-200 bg-[#f7f8ef]/95 text-olive-900 shadow-sm backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 md:flex md:h-[72px] md:items-center md:gap-5">
          <div className="flex h-14 items-center justify-between md:h-full">
            <button
              type="button"
              onClick={() => setPage('home')}
              className="flex items-center gap-2 rounded-lg text-left"
              aria-label="Bloom NOW home"
            >
              <img
                src="/bloom-now-logo.png"
                alt=""
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="font-semibold tracking-tight text-olive-900">Bloom NOW</span>
            </button>

            <div className="md:hidden">
              {user ? (
                <button
                  type="button"
                  onClick={() => setPage('profile')}
                  className="rounded-full bg-blush-100 px-3 py-2 text-sm font-semibold text-olive-900"
                >
                  {user.email.split('@')[0]}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPage('profile')}
                  className="rounded-full bg-blush-100 px-4 py-2 text-sm font-semibold text-olive-900"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>

          <div className="flex h-10 items-center gap-1 overflow-x-auto pb-1 md:h-full md:flex-1 md:justify-end md:overflow-visible md:pb-0">
            {NAV_ITEMS.map((item) => (
              <NavigationButton
                key={item.page}
                page={item.page}
                currentPage={page}
                onNavigate={setPage}
              >
                {item.label}
              </NavigationButton>
            ))}
            {user && (
              <NavigationButton page="profile" currentPage={page} onNavigate={setPage}>
                Profile
              </NavigationButton>
            )}
            {user && (
              <NavigationButton page="admin" currentPage={page} onNavigate={setPage}>
                Admin
              </NavigationButton>
            )}
          </div>

          {!user && (
            <button
              type="button"
              onClick={() => setPage('profile')}
              className="hidden rounded-full bg-blush-100 px-4 py-2 text-sm font-semibold text-olive-900 transition-colors hover:bg-blush-200 md:block"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {page === 'home' && <Home onNavigate={setPage} />}
      {page === 'search' && <Search />}
      {page === 'directory' && <Directory onNavigate={setPage} />}
      {page === 'education' && <EducationHub onNavigate={setPage} />}
      {page === 'contributors' && <Contributors />}
      {page === 'profile' && <UserProfile onNavigate={setPage} />}
      {page === 'admin' && <Admin />}
    </div>
  )
}

export default App
