import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { checkContentUpdate } from '../lib/contentUpdates'

export function NewContentBadge({ contentKey }: { contentKey: string }) {
  const { profile } = useAuth()
  const [isNew, setIsNew] = useState(false)

  useEffect(() => {
    if (!profile) return
    checkContentUpdate(profile.id, contentKey).then(s => setIsNew(s.isNew))
  }, [profile, contentKey])

  if (!isNew) return null

  return (
    <span className="text-[9px] font-extrabold bg-[#f5c518] text-[#1a3a6b] px-1.5 py-0.5 rounded-full leading-none uppercase tracking-wide shrink-0">
      New
    </span>
  )
}
