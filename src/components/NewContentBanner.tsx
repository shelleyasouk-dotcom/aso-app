import { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { checkContentUpdate, markContentSeen } from '../lib/contentUpdates'

export function NewContentBanner({ contentKey }: { contentKey: string }) {
  const { profile } = useAuth()
  const [status, setStatus] = useState<{ isNew: boolean; summary: string | null; version: string | null }>({ isNew: false, summary: null, version: null })

  useEffect(() => {
    if (!profile) return
    checkContentUpdate(profile.id, contentKey).then(s => {
      setStatus(s)
      if (s.isNew && s.version) markContentSeen(profile.id, contentKey, s.version)
    })
  }, [profile, contentKey])

  if (!status.isNew || !status.summary) return null

  return (
    <div className="bg-[#f5c518]/15 border border-[#f5c518]/40 rounded-2xl px-4 py-3 flex items-start gap-2.5">
      <Sparkles size={16} className="text-[#1a3a6b] shrink-0 mt-0.5" />
      <div>
        <p className="text-xs font-extrabold text-[#1a3a6b] uppercase tracking-wide mb-0.5">New content</p>
        <p className="text-xs text-[#1a3a6b]/80 leading-snug">{status.summary}</p>
      </div>
    </div>
  )
}
