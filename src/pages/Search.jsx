import { useState, useMemo, useEffect } from 'react'
import HelplineBar from '../components/HelplineBar'
import OrgCard from '../components/OrgCard'
import { mockOrganisations } from '../data/mockOrganisations'
import { filterOrganisations } from '../lib/searchOrganisations'

const REGIONS = [
  { value: 'worldwide', label: '🌍 Worldwide' },
  { value: 'africa', label: '🌍 Africa' },
  { value: 'asia', label: '🌏 Asia' },
  { value: 'europe', label: '🌍 Europe' },
  { value: 'north_america', label: '🌎 North America' },
  { value: 'south_america', label: '🌎 South America' },
  { value: 'oceania', label: '🌏 Oceania' }
]

const TYPES = [
  { value: 'therapist', label: '👨‍⚕️ Therapist' },
  { value: 'ngo', label: '🤝 NGO' },
  { value: 'helpline', label: '☎️ Helpline' },
  { value: 'hospital', label: '🏥 Hospital' },
  { value: 'support_group', label: '👥 Support Group' },
  { value: 'crisis_center', label: '🚨 Crisis Center' }
]

const MODALITIES = [
  { value: 'phone', label: '☎️ Phone' },
  { value: 'chat', label: '💬 Chat' },
  { value: 'video', label: '📹 Video' },
  { value: 'email', label: '📧 Email' },
  { value: 'in_person', label: '🤝 In-Person' }
]

const COST_TYPES = [
  { value: 'free', label: '🆓 Free' },
  { value: 'sliding_scale', label: '💰 Sliding Scale' },
  { value: 'paid', label: '💳 Paid' }
]

const LANGUAGES = [
  { value: 'en', label: '🗣️ English' },
  { value: 'es', label: '🗣️ Spanish' },
  { value: 'hi', label: '🗣️ Hindi' },
  { value: 'fr', label: '🗣️ French' },
  { value: 'pt', label: '🗣️ Portuguese' },
  { value: 'zh', label: '🗣️ Chinese' },
  { value: 'ja', label: '🗣️ Japanese' },
  { value: 'de', label: '🗣️ German' }
]

function FilterSelect({ id, label, value, options, onChange }) {
  return (
    <label htmlFor={id} className="block text-sm font-medium text-olive-900">
      {label}
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 block w-full rounded-xl border border-olive-200 bg-white px-3 py-2.5 text-sm text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
      >
        <option value="">All {label.toLowerCase()}s</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

export default function Search({ initialSearchText = '' }) {
  const [searchText, setSearchText] = useState(initialSearchText)
  const [filters, setFilters] = useState({
    regions: [],
    types: [],
    modalities: [],
    costTypes: [],
    languages: []
  })

  const filteredOrgs = useMemo(
    () => filterOrganisations(mockOrganisations, searchText, filters),
    [searchText, filters]
  )
  const hasActiveFilters =
    searchText.trim() !== '' || Object.values(filters).some(values => values.length > 0)

  useEffect(() => {
    setSearchText(initialSearchText)
  }, [initialSearchText])

  const setFilter = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value ? [value] : []
    }))
  }

  const clearFilters = () => {
    setFilters({
      regions: [],
      types: [],
      modalities: [],
      costTypes: [],
      languages: []
    })
    setSearchText('')
  }

  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <HelplineBar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search Mental Health Services</h1>
        <p className="text-gray-600 mb-6">
          Search the wider sample directory by name, location, or service type. Its listings and
          contact details are not verified; confirm details on an organisation’s official website
          before relying on them.
        </p>

        <div className="mb-8">
          <label htmlFor="service-search" className="mb-2 block text-sm font-medium text-olive-900">
            Search by organisation or location
          </label>
          <input
            id="service-search"
            type="text"
            placeholder="Enter an organisation, city, country, or region"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full rounded-xl border border-olive-200 bg-white px-4 py-3 text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
          />
        </div>

        <div className="mb-8 rounded-2xl border border-olive-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-olive-900">Filters</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-olive-700 hover:text-olive-900"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FilterSelect
              id="region-filter"
              label="Region"
              value={filters.regions[0] || ''}
              options={REGIONS}
              onChange={(value) => setFilter('regions', value)}
            />
            <FilterSelect
              id="type-filter"
              label="Service type"
              value={filters.types[0] || ''}
              options={TYPES}
              onChange={(value) => setFilter('types', value)}
            />
            <FilterSelect
              id="cost-filter"
              label="Cost"
              value={filters.costTypes[0] || ''}
              options={COST_TYPES}
              onChange={(value) => setFilter('costTypes', value)}
            />
            <FilterSelect
              id="modality-filter"
              label="Support method"
              value={filters.modalities[0] || ''}
              options={MODALITIES}
              onChange={(value) => setFilter('modalities', value)}
            />
            <FilterSelect
              id="language-filter"
              label="Language"
              value={filters.languages[0] || ''}
              options={LANGUAGES}
              onChange={(value) => setFilter('languages', value)}
            />
          </div>
        </div>

        {hasActiveFilters ? (
          <section aria-live="polite" aria-label="Search results">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {filteredOrgs.length} result{filteredOrgs.length !== 1 ? 's' : ''} found
              </h2>
            </div>

            {filteredOrgs.length === 0 ? (
              <div className="rounded-lg border border-blush-200 bg-blush-100 p-6 text-center">
                <p className="text-blush-900">
                  No services match your search. Try another location or adjust your filters.
                </p>
              </div>
            ) : (
              <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredOrgs.map(org => (
                  <OrgCard key={org.id} org={org} featured />
                ))}
              </div>
            )}
          </section>
        ) : (
          <div
            role="status"
            className="rounded-2xl border border-olive-100 bg-white p-6 text-center text-olive-800"
          >
            Enter a location or choose a filter to see matching services.
          </div>
        )}

        <div className="mt-12 rounded border border-blush-200 bg-blush-100 p-4">
          <p className="text-sm text-olive-900">
            <span className="font-semibold">Please note:</span> The wider directory contains sample
            listings. Do not rely on contact details there. Browse Support for three services with
            details checked against their official websites.
          </p>
        </div>
      </div>
    </div>
  )
}
