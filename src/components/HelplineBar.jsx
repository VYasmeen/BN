import { CRITICAL_HELPLINES } from '../constants/helplines'

export default function HelplineBar() {
  return (
    <section aria-labelledby="helpline-heading" className="bg-rose-700 text-white shadow-sm">
      <div className="mx-auto max-w-6xl px-4 py-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="helpline-heading" className="mr-1 text-sm font-bold">
            Immediate support · Free helplines:
          </h2>
          {CRITICAL_HELPLINES.map(line => (
            <a
              key={line.id}
              href={`tel:${line.dialPhone}`}
              aria-label={`Call ${line.name} in ${line.country} at ${line.phone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-800 px-3 py-1.5 text-sm transition hover:bg-rose-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <span>{line.country}</span>
              <span className="font-bold underline underline-offset-2">
                {line.phone}
              </span>
            </a>
          ))}
          <a
            href="https://findahelpline.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-2 py-1 text-sm font-semibold underline underline-offset-2 hover:text-rose-100"
          >
            Find a verified local helpline
          </a>
        </div>
        <p className="mt-1 text-xs text-rose-100">
          Country-specific numbers. If you are in immediate danger, contact your local emergency
          service.
        </p>
      </div>
    </section>
  )
}
