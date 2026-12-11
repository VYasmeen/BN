const MODALITY_ICONS = {
  phone: '☎️',
  chat: '💬',
  video: '📹',
  email: '📧',
  in_person: '🤝'
}

const TYPE_ICONS = {
  therapist: '👩‍⚕️',
  ngo: '🤝',
  helpline: '☎️',
  hospital: '🏥',
  support_group: '👥',
  crisis_center: '🆘'
}

const LANGUAGE_NAMES = {
  en: 'English',
  es: 'Spanish',
  hi: 'Hindi',
  fr: 'French',
  pt: 'Portuguese',
  zh: 'Chinese',
  ja: 'Japanese',
  de: 'German',
  ta: 'Tamil',
  tl: 'Tagalog',
  id: 'Indonesian',
  zu: 'Zulu',
  xh: 'Xhosa',
  sw: 'Swahili',
  ms: 'Malay'
}

export default function OrgCard({ org, featured = false }) {
  const phone = org.contacts?.find((contact) => contact.type === 'phone')
  const logo = org.logo_text || TYPE_ICONS[org.type] || '♡'

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border border-olive-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-olive-300 hover:shadow-lg ${
        featured ? 'min-h-[390px]' : ''
      }`}
    >
      <div className="flex items-start gap-4">
        <div
          aria-hidden="true"
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#edf2eb] text-lg font-bold text-olive-800"
        >
          {logo}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold leading-6 text-olive-900">{org.name}</h2>
            {org.contact_verified && (
              <span className="rounded-full bg-olive-50 px-2.5 py-1 text-xs font-semibold text-olive-800">
                Official contact
              </span>
            )}
            {!featured && !org.contact_verified && (
              <span className="rounded-full bg-blush-100 px-2.5 py-1 text-xs font-semibold text-blush-900">
                Sample listing
              </span>
            )}
          </div>
          {(org.city || org.country) && (
            <p className="mt-1 text-sm text-gray-500">
              {[org.city, org.state, org.country].filter(Boolean).join(', ')}
            </p>
          )}
        </div>
      </div>

      <p className="mt-5 leading-6 text-gray-700">{org.short_desc}</p>

      {org.support_label && (
        <span className="mt-4 inline-flex w-fit rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold text-blush-800">
          {org.support_label}
        </span>
      )}

      {!featured && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">
            {org.cost_type && (
              <span className="rounded-full bg-blush-100 px-3 py-1 text-xs font-medium text-blush-800">
                {org.cost_type === 'free' && 'Free'}
                {org.cost_type === 'sliding_scale' && 'Sliding scale'}
                {org.cost_type === 'paid' && org.cost_per_session && `$${org.cost_per_session}/session`}
                {org.cost_type === 'paid' && !org.cost_per_session && 'Paid'}
              </span>
            )}
            {org.modalities?.map((modality) => (
              <span
                key={modality}
                className="rounded-full bg-blush-50 px-3 py-1 text-xs font-medium text-blush-800"
              >
                {MODALITY_ICONS[modality] || '•'} {modality.replace('_', ' ')}
              </span>
            ))}
          </div>

          {org.languages?.length > 0 && (
            <p className="mt-4 text-sm text-gray-600">
              <span className="font-medium">Languages: </span>
              {org.languages.map((language) => LANGUAGE_NAMES[language] || language.toUpperCase()).join(', ')}
            </p>
          )}
        </>
      )}

      {org.availability?.notes && (
        <p className="mt-4 text-sm text-gray-600">
          <span className="font-medium">Hours: </span>
          {org.availability.notes}
        </p>
      )}

      {org.crisis_support && (
        <p className="mt-3 text-sm text-olive-800">
          This is a listening support line, not an emergency service.
        </p>
      )}

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-olive-100 pt-5">
        {org.website_url && org.contact_verified ? (
          <a
            href={org.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-olive-300 px-4 py-2 text-center text-sm font-semibold text-olive-800 transition hover:bg-olive-50"
          >
            Visit Website
          </a>
        ) : (
          <span />
        )}
        {phone && org.contact_verified && (
          <a
            href={`tel:${phone.value.replace(/[^\d+]/g, '')}`}
            className="ml-auto rounded-full bg-olive-700 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-olive-800"
          >
            Call Now
          </a>
        )}
      </div>
    </article>
  )
}
