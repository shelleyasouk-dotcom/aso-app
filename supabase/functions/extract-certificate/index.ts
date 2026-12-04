// Supabase Edge Function — extract-certificate
//
// Reads an uploaded certificate (DBS, First Aid, Safeguarding, Anaphylaxis,
// or any other coach certificate) using Claude, and pulls out a title,
// issue date and expiry date, so staff don't have to retype them. Always
// shown to the user for review before saving.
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

  const prompt = `This is a photo or scan of a staff certificate — it could be a DBS (criminal records) certificate, a First Aid certificate, a Safeguarding training certificate, an Anaphylaxis/allergy training certificate, a coaching qualification, or something similar. Read it and reply with ONLY a JSON object, no other text, in exactly this shape:
{"title": string or null, "number": string or null, "issued_date": "YYYY-MM-DD" or null, "expiry_date": "YYYY-MM-DD" or null}

- title: a short name for what this certificate is (e.g. "DBS Certificate", "Paediatric First Aid", "Safeguarding Level 1", "Anaphylaxis Training"). Null if genuinely unclear.
- number: the certificate/reference number if one is printed (e.g. a DBS certificate number). Null if there isn't one or it's not a DBS certificate.
- issued_date: the date the certificate was issued, awarded, or completed, in YYYY-MM-DD format. Null if you can't find a clear date.
- expiry_date: the date the certificate expires or is valid until, in YYYY-MM-DD format, ONLY if an expiry date is actually printed on the document. Null if no expiry date is shown (many certificates, like DBS, don't show one).`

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

  let parsed: { title: string | null; number: string | null; issued_date: string | null; expiry_date: string | null }
  try {
    const jsonMatch = textBlock.match(/\{[\s\S]*\}/)
    parsed = JSON.parse(jsonMatch ? jsonMatch[0] : textBlock)
  } catch {
    parsed = { title: null, number: null, issued_date: null, expiry_date: null }
  }

  return new Response(JSON.stringify(parsed), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})
