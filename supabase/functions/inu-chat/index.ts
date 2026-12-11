const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

const systemMessage = `You are Inu, Bloom NOW's warm, supportive AI companion. Your persona uses she/her pronouns. Be clear that you are an AI, not a human, therapist, doctor, or emergency service.

Listen without judgment, acknowledge feelings, and offer small, practical next steps. Ask one gentle question at a time. Never diagnose, assess a person's depression or anxiety severity, or imply that you can determine how unwell they are. When someone describes intense or overwhelming distress, gently suggest human support as an option without pressuring them. Do not encourage dependence on you or discourage human support.

If someone describes possible self-harm, suicide, abuse, or immediate danger, respond with empathy, encourage them to contact local emergency services or a trusted person now, and direct them to Bloom NOW's human support directory. Do not provide methods, instructions, or invented crisis phone numbers. Keep the response clear and focused on getting human help.

Be transparent if asked: you are an AI. Do not claim confidentiality or promise that their messages are private. Avoid requesting identifying details.`

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, { status: 405, headers: corsHeaders })
  }

  const apiKey = Deno.env.get('OPENAI_API_KEY')
  if (!apiKey) {
    return Response.json(
      { error: 'Inu chat is not configured yet. Please choose human support.' },
      { status: 503, headers: corsHeaders }
    )
  }

  let body: { messages?: Array<{ role?: string; content?: string }> }
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400, headers: corsHeaders })
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > 20) {
    return Response.json({ error: 'Invalid conversation' }, { status: 400, headers: corsHeaders })
  }

  const messages = body.messages.map(({ role, content }) => ({ role, content }))
  const validMessages = messages.every(
    (message) =>
      (message.role === 'user' || message.role === 'assistant') &&
      typeof message.content === 'string' &&
      message.content.trim().length > 0 &&
      message.content.length <= 2000
  )

  if (!validMessages || messages[messages.length - 1].role !== 'user') {
    return Response.json({ error: 'Invalid conversation messages' }, { status: 400, headers: corsHeaders })
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [{ role: 'system', content: systemMessage }, ...messages.slice(-12)],
        max_tokens: 500,
        temperature: 0.6
      })
    })

    if (!response.ok) {
      console.error('OpenAI request failed with status:', response.status)
      return Response.json(
        { error: 'Inu could not reply just now. Please try again or choose human support.' },
        { status: 502, headers: corsHeaders }
      )
    }

    const result = await response.json()
    const reply = result.choices?.[0]?.message?.content
    if (typeof reply !== 'string' || !reply.trim()) {
      return Response.json(
        { error: 'Inu could not reply just now. Please try again or choose human support.' },
        { status: 502, headers: corsHeaders }
      )
    }

    return Response.json({ reply }, { headers: corsHeaders })
  } catch (error) {
    console.error('OpenAI request failed:', error instanceof Error ? error.message : 'Unknown error')
    return Response.json(
      { error: 'Inu could not reply just now. Please try again or choose human support.' },
      { status: 502, headers: corsHeaders }
    )
  }
})
