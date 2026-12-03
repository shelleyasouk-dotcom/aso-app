import { supabase } from './supabase'

export interface ContentUpdateStatus {
  isNew: boolean
  version: string | null
  summary: string | null
}

export async function checkContentUpdate(userId: string, contentKey: string): Promise<ContentUpdateStatus> {
  const [{ data: latest }, { data: seen }] = await Promise.all([
    supabase.from('content_updates').select('version, summary').eq('content_key', contentKey)
      .order('published_at', { ascending: false }).limit(1).maybeSingle(),
    supabase.from('content_update_views').select('last_seen_version').eq('user_id', userId).eq('content_key', contentKey).maybeSingle(),
  ])
  if (!latest) return { isNew: false, version: null, summary: null }
  return {
    isNew: latest.version !== seen?.last_seen_version,
    version: latest.version,
    summary: latest.summary,
  }
}

export async function markContentSeen(userId: string, contentKey: string, version: string) {
  await supabase.from('content_update_views').upsert({
    user_id: userId, content_key: contentKey, last_seen_version: version, seen_at: new Date().toISOString(),
  }, { onConflict: 'user_id,content_key' })
}
