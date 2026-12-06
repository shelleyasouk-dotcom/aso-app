import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Layout } from '../../components/layout/Layout'
import { supabase } from '../../lib/supabase'
import { ReviewDetailView } from './ReviewDetailView'
import type { LeadCoachReview, LeadCoachReviewSchool } from '../../types'

export function MyReviewDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [review, setReview] = useState<LeadCoachReview | null>(null)
  const [schoolAnswers, setSchoolAnswers] = useState<LeadCoachReviewSchool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    async function load() {
      const [{ data: r }, { data: sa }] = await Promise.all([
        supabase.from('lead_coach_reviews').select('*').eq('id', id!).single(),
        supabase.from('lead_coach_review_schools').select('*, school:schools(id, name)').eq('review_id', id!),
      ])
      setReview(r)
      setSchoolAnswers((sa ?? []) as LeadCoachReviewSchool[])
      setLoading(false)
    }
    load()
  }, [id])

  return (
    <Layout title="My Review" showBack>
      <div className="px-4 pt-6 pb-8">
        {loading ? (
          <p className="text-center text-gray-400 py-12 text-sm">Loading…</p>
        ) : !review ? (
          <p className="text-center text-gray-400 py-12 text-sm">Review not found.</p>
        ) : (
          <>
            <p className="text-sm font-semibold text-gray-500 mb-3">{review.academic_year} · Semester {review.semester_number}</p>
            <ReviewDetailView review={review} schoolAnswers={schoolAnswers} />
          </>
        )}
      </div>
    </Layout>
  )
}
