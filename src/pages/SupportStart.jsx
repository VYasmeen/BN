import { useState } from 'react'
import HelplineBar from '../components/HelplineBar'

export default function SupportStart({ onNavigate, onStartChat }) {
  const [story, setStory] = useState('')

  return (
    <div className="min-h-screen bg-[#fbf9f4]">
      <HelplineBar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-8 text-sm font-semibold text-olive-700 hover:text-olive-900"
        >
          ← Back home
        </button>
        <section className="rounded-3xl border border-olive-100 bg-white p-6 shadow-sm sm:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-olive-700">
            You don’t have to figure it out alone
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-olive-900 sm:text-4xl">
            What kind of support would feel right?
          </h1>
          <p className="mt-4 leading-7 text-olive-900/80">
            Share a little about what’s on your mind, or choose a next step without sharing.
          </p>
          <label htmlFor="support-story" className="mt-7 block text-sm font-semibold text-olive-900">
            What’s going on? <span className="font-normal text-olive-700">(optional)</span>
          </label>
          <textarea
            id="support-story"
            value={story}
            onChange={(event) => setStory(event.target.value)}
            maxLength={1000}
            rows={4}
            placeholder="For example: I have an exam coming up and I’m feeling anxious."
            className="mt-2 w-full resize-y rounded-2xl border border-olive-200 bg-[#fbf9f4] p-4 text-olive-900 outline-none transition focus:border-olive-500 focus:ring-2 focus:ring-olive-200"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onStartChat(story.trim())}
              className="rounded-2xl bg-olive-700 p-5 text-left text-white transition hover:bg-olive-800 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:ring-offset-2"
            >
              <span className="block text-lg font-semibold">Talk with Inu (demo)</span>
              <span className="mt-2 block text-sm leading-6 text-white/90">
                Preview a scripted chat. This version is not a live AI.
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('directory')}
              className="rounded-2xl border border-olive-200 bg-[#f7f8ef] p-5 text-left text-olive-900 transition hover:border-olive-400 hover:bg-olive-100 focus:outline-none focus:ring-2 focus:ring-olive-500 focus:ring-offset-2"
            >
              <span className="block text-lg font-semibold">Talk to a human</span>
              <span className="mt-2 block text-sm leading-6 text-olive-800">
                Explore therapists, hospitals, and other support services.
              </span>
            </button>
          </div>
          <p className="mt-6 text-sm leading-6 text-olive-700">
            This demo keeps messages in your current browser session; they are not sent to an AI
            service or saved. Choosing human support opens the directory without sending this note.
          </p>
        </section>
      </main>
    </div>
  )
}
