// Supabase Edge Function — extract-invoice
//
// Reads an uploaded school invoice (PDF or photo) using Claude, and pulls
// out the billing period and the total amount charged, so staff don't
// have to retype them. Always shown to the user for review before saving
// — this is a starting point, not an auto-approval.
//
// Required secret: ANTHROPIC_API_KEY
// Keep "Enforce JWT Verification" ON — only logged-in app users call this.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const ANTHROPIC_API_KEY = Deno.env.get('ANTHROPIC_API_KEY')
  if (!ANTHROPIC_API_KEY) {
    return new Response(JSON.stringify({ error: 'ANTHROPIC_API_KEY not set' }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  let body: { fileBase64?: string; mediaType?: string }
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  }

  if (!body.fileBase64 || !body.mediaType) {
    return new Response(JSON.stringify({ error: 'Missing file' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
  }

  const isPdf = body.mediaType === 'application/pdf'
  const documentBlock = isPdf
    ? { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data: body.fileBase64 } }
    : { type: 'image', source: { type: 'base64', media_type: body.mediaType, data: body.fileBase64 } }

  const prompt = `This is an invoice from a school charging a hall-hire fee. Read it and reply with ONLY a JSON object, no other text, in exactly this shape:
{"period_label": string or null, "amount_charged": number or null}

- period_label: a short description of the billing period/term this invoice covers (e.g. "Autumn Term 2026", "Sept-Dec 2026", or the date range shown). Null if you can't tell.
- amount_charged: the total amount due on the invoice, as a plain number (e.g. 180.00). Null if you can't find a clear total.`

  const claudeRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5',
      max_tokens: 300,
      messages: [{
        role: 'user',
        content: [documentBlock, { type: 'text', text: prompt }],
      }],
    }),
  })

  if (!claudeRes.ok) {
    const text = await claudeRes.text()
    return new Response(JSON.stringify({ error: `Claude API error: ${text}` }), {
      status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  const data = await claudeRes.json()
  const textBlock = data.content?.find((c: { type: string }) => c.type === 'text')?.text ?? '{}'

  let parsed: { period_label: string | null; amount_charged: number | null }
  try {
    const jsonMatch = textBlock.match(/\{[\s\S]*\}/)
    parsed = JSON.parse(jsonMatch ? jsonMatch[0] : textBlock)
  } catch {
    parsed = { period_label: null, amount_charged: null }
  }

  return new Response(JSON.stringify(parsed), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
