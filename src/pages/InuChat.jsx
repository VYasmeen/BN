import { useEffect, useRef, useState } from 'react'
import HelplineBar from '../components/HelplineBar'

function getDemoReply(message) {
  if (/\b(exam|exams|test|tests|study|studying)\b/i.test(message)) {
    return 'Exams can bring a lot of pressure. A small next step might be reviewing one topic or taking a short break. This is a scripted sample reply, not personal mental-health advice.'
  }

  return 'Thanks for sharing. This is a scripted demo, so I can’t understand your situation yet. If you want personal support, choose “Talk to a human” to explore the directory.'
}

export default function InuChat({ initialStory, onInitialStorySent, onNavigate }) {
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)
  const initialStorySent = useRef(false)

  const sendMessage = async (value) => {
    const content = value.trim()
    if (!content || loading) return

    const nextMessages = [...messages, { role: 'user', content }]
    setMessages(nextMessages)
    setDraft('')
    setLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 300))
    setMessages((current) => [
      ...current,
      { role: 'assistant', content: getDemoReply(content) }
    ])
    setLoading(false)
    inputRef.current?.focus()
  }

  useEffect(() => {
    if (!initialStory.trim() || initialStorySent.current) return
    initialStorySent.current = true
    onInitialStorySent()
    void sendMessage(initialStory)
  }, [initialStory])

  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <HelplineBar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('support-start')}
            className="text-sm font-semibold text-olive-700 hover:text-olive-900"
          >
            ← Choose support
          </button>
          <button
            type="button"
            onClick={() => onNavigate('directory')}
            className="rounded-full border border-olive-300 bg-white px-4 py-2 text-sm font-semibold text-olive-900 hover:bg-olive-100"
          >
            Talk to a human
          </button>
        </div>

        <section className="flex min-h-[70vh] flex-col overflow-hidden rounded-3xl border border-olive-100 bg-white shadow-sm">
          <header className="border-b border-olive-100 bg-[#f7f8ef] p-5 sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
              Bloom NOW companion
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-olive-900">Inu</h1>
            <p className="mt-1 text-sm text-olive-700">
              She/her character · scripted demo · not a live AI or therapist
            </p>
          </header>

          <div
            aria-live="polite"
            aria-label="Conversation with Inu"
            className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6"
          >
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f7f8ef] p-4 text-sm leading-6 text-olive-900">
              Hi, I’m Inu. This is a scripted demo, not a live AI. You can try a sample message, or
              choose human support for a real conversation.
            </div>
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`max-w-[90%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-6 ${
                  message.role === 'user'
                    ? 'ml-auto rounded-tr-sm bg-olive-700 text-white'
                    : 'rounded-tl-sm bg-[#f7f8ef] text-olive-900'
                }`}
              >
                {message.content}
              </div>
            ))}
            {loading && (
              <p role="status" className="text-sm text-olive-700">
                Inu is replying…
              </p>
            )}
          </div>

          <div className="border-t border-olive-100 p-4 sm:p-6">
            <p className="mb-3 text-xs leading-5 text-olive-700">
              If you may be in immediate danger, contact local emergency services or choose human
              support now. This scripted demo cannot respond to crisis disclosures.
            </p>
            <form
              onSubmit={(event) => {
                event.preventDefault()
                void sendMessage(draft)
              }}
              className="flex items-end gap-3"
            >
              <label htmlFor="inu-message" className="sr-only">
                Message Inu
              </label>
              <textarea
                id="inu-message"
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={2000}
                rows={2}
                disabled={loading}
                placeholder="Write a message…"
                className="min-h-12 flex-1 resize-y rounded-2xl border border-olive-200 p-3 text-sm text-olive-900 outline-none focus:border-olive-500 focus:ring-2 focus:ring-olive-200 disabled:bg-gray-100"
              />
              <button
                type="submit"
                disabled={loading || !draft.trim()}
                className="rounded-full bg-olive-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-olive-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}
