import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Plus, AlertTriangle } from 'lucide-react'
import { Layout } from '../../components/layout/Layout'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { ReviewDetailView } from './ReviewDetailView'
import type { LeadCoachReview, LeadCoachReviewSchool, LeadCoachReviewAction, LeadCoachReviewActionStatus } from '../../types'

const STATUS_LABEL: Record<LeadCoachReviewActionStatus, string> = { open: 'Open', in_progress: 'In progress', done: 'Done' }
const STATUS_COLOR: Record<LeadCoachReviewActionStatus, string> = {
  open: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  done: 'bg-green-100 text-green-700',
}

function emptyActionForm() {
  return { concern: '', agreed_action: '', responsible_text: '', target_date: '', follow_up_date: '', status: 'open' as LeadCoachReviewActionStatus, confidential_notes: '' }
}

export function LeadCoachReviewAdminDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { profile } = useAuth()
  const [review, setReview] = useState<LeadCoachReview | null>(null)
  const [schoolAnswers, setSchoolAnswers] = useState<LeadCoachReviewSchool[]>([])
  const [actions, setActions] = useState<LeadCoachReviewAction[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyActionForm())
  const [saving, setSaving] = useState(false)

  async function load() {
    if (!id) return
    const [{ data: r }, { data: sa }, { data: ac }] = await Promise.all([
      supabase.from('lead_coach_reviews').select('*, coach:profiles!coach_id(id, full_name, area)').eq('id', id).single(),
      supabase.from('lead_coach_review_schools').select('*, school:schools(id, name)').eq('review_id', id),
      supabase.from('lead_coach_review_actions').select('*, responsible:profiles!responsible_id(id, full_name)').eq('review_id', id).order('created_at', { ascending: false }),
    ])
    setReview(r as LeadCoachReview)
    setSchoolAnswers((sa ?? []) as LeadCoachReviewSchool[])
    setActions((ac ?? []) as LeadCoachReviewAction[])
    setLoading(false)
  }

  useEffect(() => { load() }, [id])

  function startNew() {
    setEditingId(null)
    setForm(emptyActionForm())
    setShowForm(true)
  }

  function startEdit(a: LeadCoachReviewAction) {
    setEditingId(a.id)
    setForm({
      concern: a.concern,
      agreed_action: a.agreed_action ?? '',
      responsible_text: a.responsible_text ?? '',
      target_date: a.target_date ?? '',
      follow_up_date: a.follow_up_date ?? '',
      status: a.status,
      confidential_notes: a.confidential_notes ?? '',
    })
    setShowForm(true)
  }

  async function saveAction() {
    if (!form.concern.trim() || !id || !profile) return
    setSaving(true)
    const payload = {
      review_id: id,
      concern: form.concern.trim(),
      agreed_action: form.agreed_action.trim() || null,
      responsible_text: form.responsible_text.trim() || null,
      target_date: form.target_date || null,
      follow_up_date: form.follow_up_date || null,
      status: form.status,
      confidential_notes: form.confidential_notes.trim() || null,
      created_by: profile.id,
    }
    if (editingId) {
      await supabase.from('lead_coach_review_actions').update(payload).eq('id', editingId)
    } else {
      await supabase.from('lead_coach_review_actions').insert(payload)
    }
    setSaving(false)
    setShowForm(false)
    load()
  }

  const INPUT = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
  const LABEL = "text-xs font-semibold text-gray-500 mb-1 block"

  return (
    <Layout title="Review" showBack>
      <div className="px-4 pt-6 pb-10 flex flex-col gap-4">
        {loading ? (
          <p className="text-center text-gray-400 py-12 text-sm">Loading…</p>
        ) : !review ? (
          <p className="text-center text-gray-400 py-12 text-sm">Review not found.</p>
        ) : (
          <>
            <Card>
              <p className="font-bold text-[#1a3a6b] text-lg">{review.coach?.full_name}</p>
              <p className="text-xs text-gray-400 mt-0.5">{review.academic_year} · Semester {review.semester_number} · {review.coach?.area || 'No area set'}</p>
              <span className={`inline-block mt-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${review.status === 'submitted' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                {review.status === 'submitted' ? 'Submitted' : 'Draft'}
              </span>
              {(review.flag_safety_concern || review.flag_low_confidence || review.flag_considering_leaving || review.flag_wants_meeting) && (
                <div className="flex items-start gap-2 mt-3 bg-red-50 border border-red-100 rounded-xl p-2.5">
                  <AlertTriangle size={15} className="text-red-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-red-700">
                    Flagged for attention: {[
                      review.flag_safety_concern && 'safety concern',
                      review.flag_low_confidence && 'low confidence / overwhelmed',
                      review.flag_considering_leaving && 'may be considering leaving',
                      review.flag_wants_meeting && 'requested a meeting',
                    ].filter(Boolean).join(', ')}.
                  </p>
                </div>
              )}
            </Card>

            <ReviewDetailView review={review} schoolAnswers={schoolAnswers} />

            {/* Management action section */}
            <div className="flex items-center justify-between mt-2">
              <p className="font-bold text-[#1a3a6b] text-sm">Management actions</p>
              <button onClick={startNew} className="flex items-center gap-1 text-xs font-semibold text-[#1a3a6b]">
                <Plus size={14} /> Add action
              </button>
            </div>

            {actions.length === 0 && !showForm && (
              <Card className="text-center py-6">
                <p className="text-gray-400 text-sm">No actions logged yet.</p>
              </Card>
            )}

            {actions.map(a => (
              <Card key={a.id} onClick={() => startEdit(a)} className="cursor-pointer">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-sm text-gray-800">{a.concern}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${STATUS_COLOR[a.status]}`}>{STATUS_LABEL[a.status]}</span>
                </div>
                {a.agreed_action && <p className="text-xs text-gray-500 mt-1">Agreed action: {a.agreed_action}</p>}
                <div className="flex flex-wrap gap-3 mt-2 text-[11px] text-gray-400">
                  {(a.responsible?.full_name || a.responsible_text) && <span>Owner: {a.responsible?.full_name || a.responsible_text}</span>}
                  {a.target_date && <span>Target: {new Date(a.target_date).toLocaleDateString('en-GB')}</span>}
                  {a.follow_up_date && <span>Follow-up: {new Date(a.follow_up_date).toLocaleDateString('en-GB')}</span>}
                </div>
                {a.confidential_notes && <p className="text-xs text-gray-500 italic mt-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5">{a.confidential_notes}</p>}
              </Card>
            ))}

            {showForm && (
              <Card>
                <p className="font-bold text-[#1a3a6b] text-sm mb-3">{editingId ? 'Edit action' : 'New action'}</p>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className={LABEL}>Concern or improvement identified</label>
                    <textarea className={INPUT} rows={2} value={form.concern} onChange={e => setForm({ ...form, concern: e.target.value })} />
                  </div>
                  <div>
                    <label className={LABEL}>Agreed action</label>
                    <textarea className={INPUT} rows={2} value={form.agreed_action} onChange={e => setForm({ ...form, agreed_action: e.target.value })} />
                  </div>
                  <div>
                    <label className={LABEL}>Person responsible</label>
                    <input className={INPUT} value={form.responsible_text} onChange={e => setForm({ ...form, responsible_text: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL}>Target date</label>
                      <input type="date" className={INPUT} value={form.target_date} onChange={e => setForm({ ...form, target_date: e.target.value })} />
                    </div>
                    <div>
                      <label className={LABEL}>Follow-up date</label>
                      <input type="date" className={INPUT} value={form.follow_up_date} onChange={e => setForm({ ...form, follow_up_date: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className={LABEL}>Status</label>
                    <select className={INPUT} value={form.status} onChange={e => setForm({ ...form, status: e.target.value as LeadCoachReviewActionStatus })}>
                      <option value="open">Open</option>
                      <option value="in_progress">In progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                  <div>
                    <label className={LABEL}>Confidential management notes</label>
                    <textarea className={INPUT} rows={3} value={form.confidential_notes} onChange={e => setForm({ ...form, confidential_notes: e.target.value })} />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={saveAction} disabled={saving || !form.concern.trim()}>{saving ? 'Saving…' : 'Save action'}</Button>
                    <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
                  </div>
                </div>
              </Card>
            )}
          </>
        )}
      </div>
    </Layout>
  )
}
