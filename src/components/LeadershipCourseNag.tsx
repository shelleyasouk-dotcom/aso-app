import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

function dismissKey(userId: string) {
  return `leadership_nag_dismissed_until_${userId}`
}

// Re-appears a day after being dismissed — nags, but not on every click.
const SNOOZE_HOURS = 24

export function LeadershipCourseNag() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [needsCourse, setNeedsCourse] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!profile || profile.role !== 'lead_coach') { setNeedsCourse(false); return }
    supabase.from('course_certificates')
      .select('id')
      .eq('user_id', profile.id)
      .eq('course_id', 'leadership_v1')
      .maybeSingle()
      .then(({ data }) => setNeedsCourse(!data))
  }, [profile])

  if (!profile || !needsCourse) return null

  const snoozeUntil = Number(localStorage.getItem(dismissKey(profile.id)) ?? 0)
  if (!dismissed && snoozeUntil && Date.now() < snoozeUntil) return null
  if (dismissed) return null

  function snooze() {
    try { localStorage.setItem(dismissKey(profile!.id), String(Date.now() + SNOOZE_HOURS * 60 * 60 * 1000)) } catch { /* ignore */ }
    setDismissed(true)
  }

  return (
    <div className="bg-[#f5c518]/15 border-b border-[#f5c518]/40 px-4 py-2.5 flex items-center gap-3">
      <GraduationCap size={16} className="text-[#1a3a6b] shrink-0" />
      <button onClick={() => navigate('/course/leadership')} className="flex-1 text-left">
        <span className="text-xs font-semibold text-[#1a3a6b]">Lead Coach Programme not completed yet — </span>
        <span className="text-xs font-bold text-[#1a3a6b] underline">start it now →</span>
      </button>
      <button onClick={snooze} className="p-1 text-[#1a3a6b]/50 hover:text-[#1a3a6b] shrink-0" aria-label="Remind me later">
        <X size={14} />
      </button>
    </div>
  )
}
