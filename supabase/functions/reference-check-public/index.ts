// Supabase Edge Function — reference-check-public
// Deploy: paste into the Supabase Dashboard's Edge Functions editor.
//
// Public, unauthenticated endpoint used by the link sent to a reference's
// referee. Uses the service-role key to read/write the reference_checks
// table directly (that table has no anon RLS policy at all — this function
// is the only way in), with the token itself acting as the access key.

import { createClient } from 'npm:@supabase/supabase-js@2'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
)

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS })

  try {
    const { action, token, answers } = await req.json()

    if (!token || typeof token !== 'string') {
      return new Response(JSON.stringify({ error: 'Missing token' }), {
        status: 400, headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }

    const { data: row, error: lookupError } = await supabase
      .from('reference_checks')
      .select('id, status, referee_name, staff_id, profiles:staff_id(full_name)')
      .eq('token', token)
      .maybeSingle()

    if (lookupError || !row) {
      return new Response(JSON.stringify({ error: 'This reference check link is not valid.' }), {
        status: 404, headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }

    const staffName = (row as unknown as { profiles: { full_name: string } | null }).profiles?.full_name ?? 'the applicant'

    if (action === 'get') {
      return new Response(JSON.stringify({
        status: row.status,
        referee_name: row.referee_name,
        staff_name: staffName,
      }), { headers: { ...CORS, 'Content-Type': 'application/json' } })
    }

    if (action === 'submit') {
      if (row.status === 'completed') {
        return new Response(JSON.stringify({ error: 'This reference has already been submitted.' }), {
          status: 409, headers: { ...CORS, 'Content-Type': 'application/json' },
        })
      }
      if (!answers || typeof answers !== 'object') {
        return new Response(JSON.stringify({ error: 'Missing answers' }), {
          status: 400, headers: { ...CORS, 'Content-Type': 'application/json' },
        })
      }

      const { error: updateError } = await supabase
        .from('reference_checks')
        .update({ answers, status: 'completed', completed_at: new Date().toISOString() })
        .eq('id', row.id)
        .eq('status', 'pending') // guards against a race between two submits

      if (updateError) {
        return new Response(JSON.stringify({ error: updateError.message }), {
          status: 500, headers: { ...CORS, 'Content-Type': 'application/json' },
        })
      }

      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...CORS, 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected error' }), {
      status: 500, headers: { ...CORS, 'Content-Type': 'application/json' },
    })
  }
})
