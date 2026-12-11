import { useState } from 'react'

export default function InuWidget({ onNavigate, onStartChat, onSearch }) {
  const [isOpen, setIsOpen] = useState(false)
  const [searchText, setSearchText] = useState('')

  const openInu = () => {
    setIsOpen(false)
    onStartChat('')
  }

  const openHumanSupport = () => {
    setIsOpen(false)
    onNavigate('directory')
  }

  const searchServices = (event) => {
    event.preventDefault()
    const query = searchText.trim()
    if (!query) return
    setIsOpen(false)
    onSearch(query)
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <section
        hidden={!isOpen}
        role="dialog"
        aria-labelledby="inu-widget-title"
        className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-3xl border border-olive-200 bg-white shadow-xl"
      >
          <header className="flex items-start justify-between bg-[#edf2eb] p-5">
            <div>
              <h2 id="inu-widget-title" className="font-semibold text-olive-900">
                Chat with Inu
              </h2>
              <p className="mt-1 text-xs text-olive-700">
                Scripted demo · not a live AI or therapist
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Inu chat"
              className="rounded-full px-2 py-1 text-olive-800 hover:bg-white"
            >
              ×
            </button>
          </header>

          <div className="space-y-4 p-5">
            <p className="text-sm leading-6 text-olive-900">
              Choose a next step. This demo keeps your text in the browser and does not send it to
              an AI service.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={openInu}
                className="rounded-xl bg-olive-700 px-4 py-3 text-sm font-semibold text-white hover:bg-olive-800"
              >
                Talk with Inu
              </button>
              <button
                type="button"
                onClick={openHumanSupport}
                className="rounded-xl border border-olive-300 bg-white px-4 py-3 text-sm font-semibold text-olive-900 hover:bg-olive-50"
              >
                Talk to a human
              </button>
            </div>
            <form onSubmit={searchServices} className="border-t border-olive-100 pt-4">
              <label htmlFor="inu-service-search" className="block text-sm font-semibold text-olive-900">
                Search support by location or service
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="inu-service-search"
                  type="search"
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  placeholder="City, country, or service"
                  className="min-w-0 flex-1 rounded-xl border border-olive-200 px-3 py-2 text-sm text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
                />
                <button
                  type="submit"
                  disabled={!searchText.trim()}
                  className="rounded-xl bg-olive-700 px-4 py-2 text-sm font-semibold text-white hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
      </section>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Inu support chat' : 'Open Inu support chat'}
        onClick={() => setIsOpen((open) => !open)}
        className="ml-auto flex items-center gap-2 rounded-full bg-olive-700 px-5 py-3 font-semibold text-white shadow-lg transition hover:bg-olive-800 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:ring-offset-2"
      >
        <span aria-hidden="true">✿</span>
        Inu
      </button>
    </div>
  )
}
