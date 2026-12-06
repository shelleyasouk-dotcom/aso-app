import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList, ChevronRight, Plus } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { Layout } from '../../components/layout/Layout'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import type { LeadCoachReview } from '../../types'

export function MyReviewsPage() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [reviews, setReviews] = useState<LeadCoachReview[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!profile) return
    supabase.from('lead_coach_reviews').select('*').eq('coach_id', profile.id)
      .order('academic_year', { ascending: false }).order('semester_number', { ascending: false })
      .then(({ data }) => { setReviews((data ?? []) as LeadCoachReview[]); setLoading(false) })
  }, [profile])

  return (
    <Layout title="My Termly Reviews" showBack>
      <div className="px-4 pt-6 flex flex-col gap-3 pb-8">
        <Button onClick={() => navigate('/termly-review')}>
          <Plus size={16} /> Start / continue this term's review
        </Button>

        {loading ? (
          <p className="text-center text-gray-400 py-8 text-sm">Loading…</p>
        ) : reviews.length === 0 ? (
          <Card className="text-center py-8">
            <ClipboardList size={32} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No reviews yet.</p>
          </Card>
        ) : (
          reviews.map(r => (
            <Card key={r.id} onClick={() => navigate(`/termly-review/${r.id}`)} className="cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#1a3a6b]">{r.academic_year} · Semester {r.semester_number}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {r.status === 'submitted' ? `Submitted ${r.submitted_at ? new Date(r.submitted_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}` : 'Draft — not yet submitted'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${r.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {r.status === 'submitted' ? 'Submitted' : 'Draft'}
                  </span>
                  <ChevronRight size={16} className="text-gray-300" />
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </Layout>
  )
}
