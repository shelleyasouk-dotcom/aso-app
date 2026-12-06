import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, Users, CheckCircle2, Clock3, AlertTriangle, Heart, LogOut, MessageSquare } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { Layout } from '../../components/layout/Layout'
import { Card } from '../../components/ui/Card'
import type { LeadCoachReview, Profile } from '../../types'

interface Stat { label: string; value: number | string; icon: React.ElementType; color: string }

function StatTile({ stat }: { stat: Stat }) {
  const Icon = stat.icon
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 flex items-center gap-2.5">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${stat.color}`}>
        <Icon size={16} />
      </div>
      <div>
        <p className="font-extrabold text-[#1a3a6b] text-lg leading-none">{stat.value}</p>
        <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{stat.label}</p>
      </div>
    </div>
  )
}

export function LeadCoachReviewsAdminPage() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [coaches, setCoaches] = useState<Profile[]>([])
  const [reviews, setReviews] = useState<LeadCoachReview[]>([])
  const [schools, setSchools] = useState<{ id: string; name: string; area: string }[]>([])
  const [reviewSchoolMap, setReviewSchoolMap] = useState<Record<string, string[]>>({}) // review_id -> school_ids

  const [filterTerm, setFilterTerm] = useState<string>('')
  const [filterArea, setFilterArea] = useState<string>('')
  const [filterSchool, setFilterSchool] = useState<string>('')
  const [filterCoach, setFilterCoach] = useState<string>('')
  const [filterFlag, setFilterFlag] = useState<'' | 'safety' | 'confidence' | 'leaving' | 'meeting'>('')

  useEffect(() => {
    async function load() {
      const [{ data: coachData }, { data: reviewData }, { data: schoolData }, { data: reviewSchools }] = await Promise.all([
        supabase.from('profiles').select('*').in('role', ['lead_coach', 'senior_lead_coach']).eq('is_archived', false),
        supabase.from('lead_coach_reviews').select('*, coach:profiles!coach_id(id, full_name, area)').order('submitted_at', { ascending: false }),
        supabase.from('schools').select('id, name, area'),
        supabase.from('lead_coach_review_schools').select('review_id, school_id'),
      ])
      setCoaches((coachData ?? []) as Profile[])
      setReviews((reviewData ?? []) as LeadCoachReview[])
      setSchools((schoolData ?? []) as { id: string; name: string; area: string }[])
      const map: Record<string, string[]> = {}
      for (const row of (reviewSchools ?? []) as { review_id: string; school_id: string }[]) {
        map[row.review_id] = [...(map[row.review_id] ?? []), row.school_id]
      }
      setReviewSchoolMap(map)
      setLoading(false)
    }
    load()
  }, [])

  const terms = useMemo(() => {
    const set = new Set(reviews.map(r => `${r.academic_year}|${r.semester_number}`))
    return Array.from(set).sort().reverse()
  }, [reviews])

  const areas = useMemo(() => [...new Set(schools.map(s => s.area).filter(Boolean))].sort(), [schools])

  const filtered = reviews.filter(r => {
    if (filterTerm && `${r.academic_year}|${r.semester_number}` !== filterTerm) return false
    if (filterCoach && r.coach_id !== filterCoach) return false
    if (filterSchool && !(reviewSchoolMap[r.id] ?? []).includes(filterSchool)) return false
    if (filterArea) {
      const schoolIdsInArea = schools.filter(s => s.area === filterArea).map(s => s.id)
      const reviewSchoolIds = reviewSchoolMap[r.id] ?? []
      if (!reviewSchoolIds.some(id => schoolIdsInArea.includes(id)) && r.coach?.area !== filterArea) return false
    }
    if (filterFlag === 'safety' && !r.flag_safety_concern) return false
    if (filterFlag === 'confidence' && !r.flag_low_confidence) return false
    if (filterFlag === 'leaving' && !r.flag_considering_leaving) return false
    if (filterFlag === 'meeting' && !r.flag_wants_meeting) return false
    return true
  })

  const submittedIds = new Set(reviews.filter(r => r.status === 'submitted').map(r => r.coach_id))
  const outstanding = coaches.filter(c => !submittedIds.has(c.id))
  const submittedCount = reviews.filter(r => r.status === 'submitted').length
  const totalDue = coaches.length
  const completionPct = totalDue > 0 ? Math.round((submittedCount / totalDue) * 100) : 0

  const stats: Stat[] = [
    { label: 'Reviews due', value: totalDue, icon: Users, color: 'bg-blue-50 text-blue-700' },
    { label: 'Submitted', value: submittedCount, icon: CheckCircle2, color: 'bg-green-50 text-green-700' },
    { label: 'Outstanding', value: outstanding.length, icon: Clock3, color: 'bg-amber-50 text-amber-700' },
    { label: 'Completion', value: `${completionPct}%`, icon: ClipboardList, color: 'bg-indigo-50 text-indigo-700' },
    { label: 'Safety flags', value: reviews.filter(r => r.flag_safety_concern).length, icon: AlertTriangle, color: 'bg-red-50 text-red-700' },
    { label: 'Low confidence', value: reviews.filter(r => r.flag_low_confidence).length, icon: Heart, color: 'bg-rose-50 text-rose-700' },
    { label: 'Considering leaving', value: reviews.filter(r => r.flag_considering_leaving).length, icon: LogOut, color: 'bg-orange-50 text-orange-700' },
    { label: 'Want a meeting', value: reviews.filter(r => r.flag_wants_meeting).length, icon: MessageSquare, color: 'bg-purple-50 text-purple-700' },
  ]

  const SELECT = "px-3 py-2 rounded-xl border border-gray-200 text-xs bg-white"

  return (
    <Layout title="Lead Coach Reviews" showBack>
      <div className="px-4 pt-6 flex flex-col gap-4 pb-10">

        <div className="grid grid-cols-2 gap-2">
          {stats.map(s => <StatTile key={s.label} stat={s} />)}
        </div>

        {outstanding.length > 0 && (
          <Card className="border-amber-200 bg-amber-50">
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wide mb-1.5">Outstanding ({outstanding.length})</p>
            <p className="text-xs text-amber-700">{outstanding.map(c => c.full_name).join(', ')}</p>
          </Card>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <select className={SELECT} value={filterTerm} onChange={e => setFilterTerm(e.target.value)}>
            <option value="">All terms</option>
            {terms.map(t => { const [y, s] = t.split('|'); return <option key={t} value={t}>{y} · Sem {s}</option> })}
          </select>
          <select className={SELECT} value={filterArea} onChange={e => setFilterArea(e.target.value)}>
            <option value="">All areas</option>
            {areas.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
          <select className={SELECT} value={filterSchool} onChange={e => setFilterSchool(e.target.value)}>
            <option value="">All schools</option>
            {schools.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select className={SELECT} value={filterCoach} onChange={e => setFilterCoach(e.target.value)}>
            <option value="">All coaches</option>
            {coaches.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
          <select className={SELECT} value={filterFlag} onChange={e => setFilterFlag(e.target.value as any)}>
            <option value="">All flags</option>
            <option value="safety">Safety concern</option>
            <option value="confidence">Low confidence</option>
            <option value="leaving">Considering leaving</option>
            <option value="meeting">Wants a meeting</option>
          </select>
        </div>

        {loading ? (
          <p className="text-center text-gray-400 py-8 text-sm">Loading…</p>
        ) : filtered.length === 0 ? (
          <Card className="text-center py-8">
            <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No reviews match these filters.</p>
          </Card>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filtered.map(r => (
              <Card key={r.id} onClick={() => navigate(`/admin/lead-coach-reviews/${r.id}`)} className="cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#1a3a6b]">{r.coach?.full_name}</p>
                    <p className="text-xs text-gray-400">{r.academic_year} · Semester {r.semester_number} · {r.coach?.area || 'No area set'}</p>
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${r.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {r.status === 'submitted' ? 'Submitted' : 'Draft'}
                  </span>
                </div>
                {(r.flag_safety_concern || r.flag_low_confidence || r.flag_considering_leaving || r.flag_wants_meeting) && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {r.flag_safety_concern && <span className="text-[10px] font-semibold bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Safety</span>}
                    {r.flag_low_confidence && <span className="text-[10px] font-semibold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">Low confidence</span>}
                    {r.flag_considering_leaving && <span className="text-[10px] font-semibold bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">May leave</span>}
                    {r.flag_wants_meeting && <span className="text-[10px] font-semibold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">Wants meeting</span>}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
