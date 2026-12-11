import { useState } from 'react'
import HelplineBar from '../components/HelplineBar'
import OrgCard from '../components/OrgCard'
import { featuredOrganisations } from '../data/featuredOrganisations'

const PAGE_SIZE = 9

export default function Directory({ onNavigate }) {
  const [currentPage, setCurrentPage] = useState(1)
  const pageCount = Math.ceil(featuredOrganisations.length / PAGE_SIZE)
  const pageOrganisations = featuredOrganisations.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <HelplineBar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <header className="mb-8 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            A few places to begin
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-olive-900 sm:text-4xl">
            Mental health support
          </h1>
          <p className="mt-3 leading-7 text-gray-600">
            Browse support services from official sources. Availability, eligibility, and contact
            details can change, so check each service’s website before reaching out.
          </p>
        </header>

        <section aria-label={`Support organisations, page ${currentPage} of ${pageCount}`}>
          <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pageOrganisations.map((org) => (
              <OrgCard key={org.id} org={org} featured />
            ))}
          </div>
        </section>

        {pageCount > 1 && (
          <nav
            aria-label="Support directory pagination"
            className="mt-8 flex items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="rounded-full border border-olive-300 px-4 py-2 text-sm font-semibold text-olive-900 hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <span aria-live="polite" className="text-sm font-medium text-olive-800">
              Page {currentPage} of {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
              disabled={currentPage === pageCount}
              className="rounded-full border border-olive-300 px-4 py-2 text-sm font-semibold text-olive-900 hover:bg-olive-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </nav>
        )}

        <div className="mt-8 rounded-2xl border border-blush-200 bg-blush-50 p-5 sm:p-6">
          <p className="leading-6 text-olive-900">
            <span className="font-semibold">Please note:</span> These are support services, not
            emergency response teams. If you or someone else is in immediate danger, contact your
            local emergency services. Samaritans provides a listening service; it is not an
            emergency service.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#edf2eb] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-olive-900">Looking for more options?</h2>
            <p className="mt-1 text-sm leading-6 text-olive-900/80">
              Search the wider sample directory by location, support type, language, and cost.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="shrink-0 rounded-full bg-olive-700 px-5 py-3 font-semibold text-white transition hover:bg-olive-800"
          >
            Search services
          </button>
        </div>
      </main>
    </div>
  )
}
