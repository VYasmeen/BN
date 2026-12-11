import { useState } from 'react'
import HelplineBar from '../components/HelplineBar'

const CONTRIBUTOR_EMAIL = 'bloomnowofficial@gmail.com'

const CONTRIBUTIONS = [
  'Evidence-informed mental health education',
  'Professional perspectives from qualified practitioners',
  'Personal stories shared with care and consent',
  'Research summaries, creative work, and awareness resources'
]

export default function Contributors() {
  const [emailDraft, setEmailDraft] = useState('')

  const prepareEmail = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Bloom NOW contributor enquiry: ${formData.get('expertise')}`
    const body = [
      `Name: ${formData.get('name')}`,
      `Reply email: ${formData.get('email')}`,
      `Area of expertise: ${formData.get('expertise')}`,
      '',
      'Message:',
      formData.get('message')
    ].join('\n')

    setEmailDraft(
      `mailto:${CONTRIBUTOR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    )
  }

  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <HelplineBar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <section className="rounded-[2rem] bg-[#edf2eb] px-6 py-10 sm:px-10 sm:py-14">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            Bloom NOW community
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-olive-900 sm:text-5xl">
            Your Voice Can Make a Difference.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-olive-900/80 sm:text-lg">
            At Bloom NOW, we believe awareness begins with conversations, shared knowledge, and
            compassionate perspectives. We welcome advocates, qualified professionals, educators,
            researchers, writers, storytellers, designers, and creators who care about mental
            wellness.
          </p>
          <a
            href="#contributor-form"
            className="mt-7 inline-flex rounded-full bg-olive-700 px-6 py-3 font-semibold text-white transition hover:bg-olive-800"
          >
            Become a Contributor
          </a>
        </section>

        <section className="grid gap-8 py-10 md:grid-cols-2 md:py-14">
          <div>
            <h2 className="text-2xl font-semibold text-olive-900">What you can contribute</h2>
            <p className="mt-3 leading-7 text-gray-600">
              Share knowledge and perspectives that help people feel informed, respected, and
              supported.
            </p>
            <ul className="mt-5 space-y-3">
              {CONTRIBUTIONS.map((contribution) => (
                <li key={contribution} className="flex items-start gap-3 text-gray-700">
                  <span aria-hidden="true" className="mt-0.5 text-olive-700">✓</span>
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-blush-200 bg-blush-50 p-4 text-sm leading-6 text-olive-900">
              Every submission is reviewed before publication. We distinguish professional advice
              from personal experience and general awareness, and do not publish unverified medical
              claims or promises of treatment outcomes.
            </p>
          </div>

          <section
            id="contributor-form"
            aria-labelledby="contributor-form-title"
            className="rounded-2xl border border-olive-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 id="contributor-form-title" className="text-2xl font-semibold text-olive-900">
              Tell us about your idea
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              Complete the form to prepare an email to {CONTRIBUTOR_EMAIL}.
            </p>

            <form onSubmit={prepareEmail} className="mt-6 space-y-4">
              <div>
                <label htmlFor="contributor-name" className="mb-1 block text-sm font-medium text-olive-900">
                  Name
                </label>
                <input
                  id="contributor-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-olive-200 bg-[#fbf9f4] px-4 py-3 text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <div>
                <label htmlFor="contributor-email" className="mb-1 block text-sm font-medium text-olive-900">
                  Email
                </label>
                <input
                  id="contributor-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-olive-200 bg-[#fbf9f4] px-4 py-3 text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <div>
                <label htmlFor="contributor-expertise" className="mb-1 block text-sm font-medium text-olive-900">
                  Area of expertise
                </label>
                <input
                  id="contributor-expertise"
                  name="expertise"
                  type="text"
                  required
                  className="w-full rounded-xl border border-olive-200 bg-[#fbf9f4] px-4 py-3 text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <div>
                <label htmlFor="contributor-message" className="mb-1 block text-sm font-medium text-olive-900">
                  A short message about your idea
                </label>
                <textarea
                  id="contributor-message"
                  name="message"
                  rows="4"
                  maxLength="1200"
                  required
                  className="w-full resize-y rounded-xl border border-olive-200 bg-[#fbf9f4] px-4 py-3 text-olive-900 focus:border-olive-500 focus:outline-none focus:ring-2 focus:ring-olive-200"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-olive-700 px-5 py-3 font-semibold text-white transition hover:bg-olive-800"
              >
                {emailDraft ? 'Prepare a new email' : 'Prepare email'}
              </button>
            </form>

            {emailDraft && (
              <p aria-live="polite" className="mt-4 rounded-xl bg-olive-50 p-4 text-sm leading-6 text-olive-900">
                Your email draft is ready. This site does not store or send your form; open your
                email app and send the draft to complete your enquiry.
                <a
                  href={emailDraft}
                  className="mt-3 inline-flex font-semibold text-olive-800 underline underline-offset-2"
                >
                  Open email draft
                </a>
              </p>
            )}

            <p className="mt-4 text-xs leading-5 text-gray-500">
              Please do not include private health information. Your details are placed in an email
              draft on your device and are sent only if you choose to send it.
            </p>
          </section>
        </section>
      </main>
    </div>
  )
}
