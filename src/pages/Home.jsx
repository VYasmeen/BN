import HelplineBar from '../components/HelplineBar'

const PATHS = [
  {
    title: 'Find support',
    description: 'Explore mental health services and find a place to begin.',
    page: 'directory',
    link: 'Browse support'
  },
  {
    title: 'Learn at your pace',
    description: 'Read thoughtful, evidence-informed mental wellness resources.',
    page: 'education',
    link: 'Visit the learning hub'
  },
  {
    title: 'Share your voice',
    description: 'Help make mental health conversations more open and caring.',
    page: 'contributors',
    link: 'Become a contributor'
  }
]

export default function Home({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#faf8f2] via-[#f7f8f2] to-[#fbf9f4]">
      <HelplineBar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
        <section className="relative isolate overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-[#eef4eb] via-[#f4f2e9] to-[#f7eaec] px-6 py-10 shadow-[0_24px_70px_-42px_rgba(74,94,67,0.42)] sm:px-10 md:grid md:min-h-[460px] md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-8 md:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#cbdcc5]/55 blur-3xl animate-[pulse_12s_ease-in-out_infinite] motion-reduce:animate-none" />
            <div
              className="absolute -right-16 top-0 h-80 w-80 rounded-full bg-[#f0d7dc]/55 blur-3xl animate-[pulse_16s_ease-in-out_infinite] motion-reduce:animate-none"
              style={{ animationDelay: '2s' }}
            />
            <div className="absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-[#e6e5c9]/45 blur-3xl animate-[pulse_14s_ease-in-out_infinite] motion-reduce:animate-none" />
            <div className="absolute right-[27%] top-12 h-64 w-64 rounded-full border border-white/60 animate-[spin_70s_linear_infinite] motion-reduce:animate-none" />
            <div className="absolute right-[31%] top-16 h-56 w-56 rounded-full border border-white/40 animate-[spin_90s_linear_infinite_reverse] motion-reduce:animate-none" />
          </div>

          <div className="hero-entrance relative z-10">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-olive-700">
              A softer place to start
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-olive-900 sm:text-5xl">
              A little support can help you bloom.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-olive-900/80 sm:text-lg">
              Bloom NOW helps you find thoughtful mental health support, learn at your own pace,
              and feel less alone along the way.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('directory')}
                className="rounded-full bg-olive-700 px-6 py-3 font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-olive-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2"
              >
                Explore support
              </button>
              <button
                type="button"
                onClick={() => onNavigate('support-start')}
                className="rounded-full border border-olive-300/80 bg-white/70 px-6 py-3 font-semibold text-olive-900 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2"
              >
                Talk it through
              </button>
              <button
                type="button"
                onClick={() => onNavigate('search')}
                className="rounded-full border border-olive-300/80 bg-white/70 px-6 py-3 font-semibold text-olive-900 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2"
              >
                Search services
              </button>
            </div>
          </div>

          <div className="hero-float relative z-10 mx-auto mt-10 flex min-h-64 w-full max-w-sm items-center justify-center md:mt-0">
            <div className="absolute h-56 w-56 rounded-full bg-[#d9e4d4]/80 blur-[1px] sm:h-64 sm:w-64" />
            <div className="absolute h-64 w-64 rounded-full border border-white/70 sm:h-72 sm:w-72" />
            <div className="relative w-full rounded-3xl border border-white/90 bg-white/80 p-6 shadow-[0_24px_60px_-32px_rgba(55,75,51,0.45)] backdrop-blur-md">
              <div className="mb-5 flex items-center gap-3">
                <img
                  src="/bloom-now-logo.png"
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-olive-900">Bloom NOW</p>
                  <p className="text-sm text-olive-700">One step at a time</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#f7f8ef] p-5">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="mb-3 h-12 w-12 text-olive-600"
                  fill="none"
                >
                  <path d="M32 54V28m0 12C18 40 13 31 14 17c13 0 22 5 22 18m-4 3c0-14 8-22 22-23 1 14-5 24-22 25" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" />
                  <path d="M20 53h24" stroke="currentColor" strokeLinecap="round" strokeWidth="2.5" />
                </svg>
                <p className="text-sm leading-6 text-olive-900">
                  You deserve care that meets you where you are.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="welcome-paths" className="py-12 sm:py-16">
          <div className="mb-6 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">Start where you are</p>
            <h2 id="welcome-paths" className="mt-2 text-2xl font-semibold text-olive-900 sm:text-3xl">
              Find the kind of support that feels right.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PATHS.map((path, index) => (
              <button
                key={path.page}
                type="button"
                onClick={() => onNavigate(path.page)}
                className="group rounded-2xl border border-white/90 bg-white/80 p-6 text-left shadow-[0_12px_34px_-28px_rgba(55,75,51,0.55)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-olive-200 hover:bg-white hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 focus-visible:ring-offset-2"
              >
                <span className="mb-5 grid h-10 w-10 place-items-center rounded-full bg-blush-100 text-sm font-bold text-blush-800 transition-transform duration-300 group-hover:scale-110">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold text-olive-900">{path.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">{path.description}</p>
                <span className="mt-5 inline-block text-sm font-semibold text-olive-700">
                  {path.link} <span aria-hidden="true">→</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
