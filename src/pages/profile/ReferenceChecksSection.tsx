import { useState, useEffect } from 'react'
import { Plus, Link2, CheckCircle2, Clock3, ShieldAlert, X } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import {
  REFEREE_SECTION, EMPLOYMENT_SECTION, CONDUCT_SECTION, SAFEGUARDING_SECTION, OVERALL_SECTION,
} from '../../data/referenceCheckQuestions'
import type { ReferenceCheck } from '../../types'

type Json = Record<string, any>

function Answer({ label, value }: { label: string; value: string | undefined }) {
  if (!value) return null
  return (
    <div className="py-1.5 border-b border-gray-50 last:border-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm text-gray-800 font-medium whitespace-pre-wrap">{value}</p>
    </div>
  )
}

function DetailModal({ ref, onClose }: { ref: ReferenceCheck; onClose: () => void }) {
  const a = ref.answers as Json
  const referee: Json = a.referee ?? {}
  const employment: Json = a.employment ?? {}
  const conduct: Json = a.conduct ?? {}
  const safeguarding: Json = a.safeguarding ?? {}
  const overall: Json = a.overall ?? {}

  const hasConcern = safeguarding.suitabilityConcerns === 'Yes' || safeguarding.disciplinaryOrAllegations === 'Yes' || safeguarding.informalConcerns === 'Yes'

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4" onClick={onClose}>
      <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white">
          <p className="font-bold text-[#1a3a6b]">Reference — {ref.referee_name}</p>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100"><X size={16} /></button>
        </div>
        <div className="p-4 flex flex-col gap-3">
          {hasConcern && (
            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-3 py-2.5">
              <ShieldAlert size={15} className="text-red-500 shrink-0 mt-0.5" />
              <p className="text-xs text-red-700 font-semibold">This reference raised a safeguarding concern — see the Safeguarding section below.</p>
            </div>
          )}

          <Card>
            <p className="font-bold text-sm text-[#1a3a6b] mb-1">About the referee</p>
            <Answer label={REFEREE_SECTION.jobTitle.question} value={referee.jobTitle} />
            <Answer label={REFEREE_SECTION.organisation.question} value={referee.organisation} />
            <Answer label={REFEREE_SECTION.relationship.question} value={referee.relationship} />
          </Card>

          <Card>
            <p className="font-bold text-sm text-[#1a3a6b] mb-1">Employment / engagement</p>
            <Answer label={EMPLOYMENT_SECTION.datesKnown.question} value={employment.datesKnown} />
            <Answer label={EMPLOYMENT_SECTION.positionHeld.question} value={employment.positionHeld} />
            <Answer label={EMPLOYMENT_SECTION.reasonForLeaving.question} value={employment.reasonForLeaving} />
          </Card>

          <Card>
            <p className="font-bold text-sm text-[#1a3a6b] mb-1">Conduct and reliability</p>
            <Answer label={CONDUCT_SECTION.reliability.question} value={conduct.reliability} />
            <Answer label={CONDUCT_SECTION.workingWithChildren.question} value={conduct.workingWithChildren} />
            <Answer label={CONDUCT_SECTION.communication.question} value={conduct.communication} />
            <Answer label={CONDUCT_SECTION.teamwork.question} value={conduct.teamwork} />
            <Answer label={CONDUCT_SECTION.trustworthiness.question} value={conduct.trustworthiness} />
          </Card>

          <Card className={hasConcern ? 'border-red-200' : ''}>
            <p className="font-bold text-sm text-[#1a3a6b] mb-1">Safeguarding suitability</p>
            <Answer label={SAFEGUARDING_SECTION.suitabilityConcerns.question} value={safeguarding.suitabilityConcerns} />
            <Answer label="Details" value={safeguarding.suitabilityConcernsDetail} />
            <Answer label={SAFEGUARDING_SECTION.disciplinaryOrAllegations.question} value={safeguarding.disciplinaryOrAllegations} />
            <Answer label="Details" value={safeguarding.disciplinaryOrAllegationsDetail} />
            <Answer label={SAFEGUARDING_SECTION.informalConcerns.question} value={safeguarding.informalConcerns} />
            <Answer label="Details" value={safeguarding.informalConcernsDetail} />
          </Card>

          <Card>
            <p className="font-bold text-sm text-[#1a3a6b] mb-1">Overall</p>
            <Answer label={OVERALL_SECTION.wouldReEmploy.question} value={overall.wouldReEmploy} />
            <Answer label={OVERALL_SECTION.wouldRecommend.question} value={overall.wouldRecommend} />
            <Answer label={OVERALL_SECTION.additionalComments.question} value={overall.additionalComments} />
          </Card>

          <p className="text-xs text-gray-400 text-center">
            Submitted {ref.completed_at ? new Date(ref.completed_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}
          </p>
        </div>
      </div>
    </div>
  )
}

export function ReferenceChecksSection({ staffId }: { staffId: string }) {
  const { profile } = useAuth()
  const [refs, setRefs] = useState<ReferenceCheck[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', relationship: '', email: '', phone: '' })
  const [saving, setSaving] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [viewing, setViewing] = useState<ReferenceCheck | null>(null)

  async function load() {
    const { data } = await supabase.from('reference_checks').select('*').eq('staff_id', staffId).order('created_at', { ascending: false })
    setRefs((data ?? []) as ReferenceCheck[])
    setLoading(false)
  }

  useEffect(() => { load() }, [staffId])

  async function addReference() {
    if (!form.name.trim() || !profile) return
    setSaving(true)
    await supabase.from('reference_checks').insert({
      staff_id: staffId,
      referee_name: form.name.trim(),
      referee_relationship: form.relationship.trim() || null,
      referee_email: form.email.trim() || null,
      referee_phone: form.phone.trim() || null,
      created_by: profile.id,
    })
    setForm({ name: '', relationship: '', email: '', phone: '' })
    setShowForm(false)
    setSaving(false)
    load()
  }

  function copyLink(ref: ReferenceCheck) {
    const url = `${window.location.origin}/reference/${ref.token}`
    navigator.clipboard?.writeText(url)
    setCopiedId(ref.id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="flex flex-col gap-3">
      {viewing && <DetailModal ref={viewing} onClose={() => setViewing(null)} />}

      <div className="flex items-center justify-between">
        <p className="font-bold text-[#1a3a6b] text-sm">Reference Checks</p>
        <button onClick={() => setShowForm(s => !s)} className="flex items-center gap-1 text-xs font-semibold text-[#1a3a6b]">
          <Plus size={14} /> Add referee
        </button>
      </div>

      {showForm && (
        <Card>
          <div className="flex flex-col gap-2.5">
            <Input label="Referee's name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <Input label="Relationship to candidate" placeholder="e.g. Former manager, Head Teacher" value={form.relationship} onChange={e => setForm({ ...form, relationship: e.target.value })} />
            <Input label="Email (optional)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            <Input label="Phone (optional)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <div className="flex gap-2 mt-1">
              <Button onClick={addReference} disabled={saving || !form.name.trim()}>{saving ? 'Saving…' : 'Create link'}</Button>
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-gray-400 text-center py-4">Loading…</p>
      ) : refs.length === 0 ? (
        <Card className="text-center py-6">
          <p className="text-gray-400 text-sm">No reference checks added yet.</p>
        </Card>
      ) : (
        refs.map(ref => {
          const a = ref.answers as Json
          const hasConcern = ref.status === 'completed' && (
            a.safeguarding?.suitabilityConcerns === 'Yes' || a.safeguarding?.disciplinaryOrAllegations === 'Yes' || a.safeguarding?.informalConcerns === 'Yes'
          )
          return (
            <Card key={ref.id} onClick={() => ref.status === 'completed' && setViewing(ref)} className={ref.status === 'completed' ? 'cursor-pointer' : ''}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-gray-800">{ref.referee_name}</p>
                  {ref.referee_relationship && <p className="text-xs text-gray-400">{ref.referee_relationship}</p>}
                </div>
                <span className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${ref.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {ref.status === 'completed' ? <CheckCircle2 size={11} /> : <Clock3 size={11} />}
                  {ref.status === 'completed' ? 'Completed' : 'Pending'}
                </span>
              </div>
              {hasConcern && (
                <p className="flex items-center gap-1 text-[11px] text-red-600 font-semibold mt-1.5">
                  <ShieldAlert size={12} /> Safeguarding concern raised
                </p>
              )}
              {ref.status === 'pending' && (
                <button
                  onClick={e => { e.stopPropagation(); copyLink(ref) }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#1a3a6b] bg-[#1a3a6b]/5 px-3 py-1.5 rounded-lg mt-2.5"
                >
                  <Link2 size={13} /> {copiedId === ref.id ? 'Link copied!' : 'Copy link to send'}
                </button>
              )}
            </Card>
          )
        })
      )}
    </div>
  )
}
