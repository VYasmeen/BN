import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Contributors from './pages/Contributors'
import Directory from './pages/Directory'
import EducationHub from './pages/EducationHub'
import Home from './pages/Home'
import InuChat from './pages/InuChat'
import Search from './pages/Search'
import SupportStart from './pages/SupportStart'
import UserProfile from './pages/UserProfile'
import Admin from './pages/Admin'
import InuWidget from './components/InuWidget'

const NAV_ITEMS = [
  { page: 'home', label: 'Home' },
  { page: 'directory', label: 'Support' },
  { page: 'search', label: 'Search' },
  { page: 'education', label: 'Learn' },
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
  const [initialStory, setInitialStory] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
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

  const startInuChat = (story) => {
    setInitialStory(story)
    setSearchQuery('')
    setPage('inu')
  }

  const navigateToPage = (nextPage) => {
    setSearchQuery('')
    setPage(nextPage)
  }

  const searchServices = (query) => {
    setSearchQuery(query)
    setPage('search')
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
              onClick={() => navigateToPage('home')}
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
                  onClick={() => navigateToPage('profile')}
                  className="rounded-full bg-blush-100 px-3 py-2 text-sm font-semibold text-olive-900"
                >
                  {user.email.split('@')[0]}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigateToPage('profile')}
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
                onNavigate={navigateToPage}
              >
                {item.label}
              </NavigationButton>
            ))}
            {user && (
              <NavigationButton page="profile" currentPage={page} onNavigate={navigateToPage}>
                Profile
              </NavigationButton>
            )}
            {user && (
              <NavigationButton page="admin" currentPage={page} onNavigate={navigateToPage}>
                Admin
              </NavigationButton>
            )}
          </div>

          {!user && (
            <button
              type="button"
              onClick={() => navigateToPage('profile')}
              className="hidden rounded-full bg-blush-100 px-4 py-2 text-sm font-semibold text-olive-900 transition-colors hover:bg-blush-200 md:block"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      {page === 'home' && <Home onNavigate={navigateToPage} />}
      {page === 'support-start' && (
        <SupportStart onNavigate={navigateToPage} onStartChat={startInuChat} />
      )}
      {page === 'inu' && (
        <InuChat
          initialStory={initialStory}
          onInitialStorySent={() => setInitialStory('')}
          onNavigate={navigateToPage}
        />
      )}
      {page === 'search' && <Search initialSearchText={searchQuery} />}
      {page === 'directory' && <Directory onNavigate={navigateToPage} />}
      {page === 'education' && <EducationHub onNavigate={navigateToPage} />}
      {page === 'contributors' && <Contributors />}
      {page === 'profile' && <UserProfile onNavigate={navigateToPage} />}
      {page === 'admin' && <Admin />}
      {page !== 'inu' && (
        <InuWidget
          onNavigate={navigateToPage}
          onStartChat={startInuChat}
          onSearch={searchServices}
        />
      )}
    </div>
  )
}

export default App
