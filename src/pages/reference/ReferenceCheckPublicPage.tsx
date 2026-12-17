import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { CheckCircle, ShieldAlert, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import {
  REFEREE_SECTION, EMPLOYMENT_SECTION, CONDUCT_SECTION, SAFEGUARDING_SECTION, OVERALL_SECTION,
  RATING_OPTIONS, YES_NO_OPTIONS,
} from '../../data/referenceCheckQuestions'

type Json = Record<string, any>

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <textarea
        value={value}
        onChange={e => onChange(e.target.value)}
        rows={2}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a3a6b]/20 focus:border-[#1a3a6b]"
      />
    </div>
  )
}

function RatingField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {RATING_OPTIONS.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              value === opt ? 'bg-[#1a3a6b] border-[#1a3a6b] text-white' : 'bg-white border-gray-200 text-gray-600'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function YesNoField({ label, value, onChange, naOption = false }: { label: string; value: string; onChange: (v: string) => void; naOption?: boolean }) {
  const options = naOption ? [...YES_NO_OPTIONS, 'Not applicable'] : YES_NO_OPTIONS
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div className="flex flex-wrap gap-1.5">
        {options.map(opt => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              value === opt ? 'bg-[#1a3a6b] border-[#1a3a6b] text-white' : 'bg-white border-gray-200 text-gray-600'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-4">
      <p className="font-bold text-[#1a3a6b] text-sm">{title}</p>
      {children}
    </div>
  )
}

export function ReferenceCheckPublicPage() {
  const { token } = useParams<{ token: string }>()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [staffName, setStaffName] = useState('')
  const [refereeName, setRefereeName] = useState('')
  const [alreadyCompleted, setAlreadyCompleted] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const [referee, setReferee] = useState<Json>({})
  const [employment, setEmployment] = useState<Json>({})
  const [conduct, setConduct] = useState<Json>({})
  const [safeguarding, setSafeguarding] = useState<Json>({})
  const [overall, setOverall] = useState<Json>({})
  const [declaration, setDeclaration] = useState(false)

  useEffect(() => {
    if (!token) return
    supabase.functions.invoke('reference-check-public', { body: { action: 'get', token } })
      .then(({ data, error: fnError }) => {
        if (fnError || !data || (data as Json).error) {
          setError((data as Json)?.error ?? 'This reference check link could not be loaded.')
        } else {
          setStaffName((data as Json).staff_name)
          setRefereeName((data as Json).referee_name)
          if ((data as Json).status === 'completed') setAlreadyCompleted(true)
        }
        setLoading(false)
      })
  }, [token])

  async function handleSubmit() {
    if (!token) return
    setSubmitting(true)
    const answers = { referee, employment, conduct, safeguarding, overall }
    const { data, error: fnError } = await supabase.functions.invoke('reference-check-public', {
      body: { action: 'submit', token, answers },
    })
    if (fnError || (data as Json)?.error) {
      setError((data as Json)?.error ?? 'Something went wrong submitting this reference. Please try again.')
      setSubmitting(false)
      return
    }
    setSubmitted(true)
    setSubmitting(false)
  }

  const safeguardingConcern = safeguarding.suitabilityConcerns === 'Yes'
    || safeguarding.disciplinaryOrAllegations === 'Yes'
    || safeguarding.informalConcerns === 'Yes'

  const canSubmit = declaration
    && conduct.reliability && conduct.workingWithChildren && conduct.communication && conduct.teamwork && conduct.trustworthiness
    && safeguarding.suitabilityConcerns && safeguarding.disciplinaryOrAllegations && safeguarding.informalConcerns
    && overall.wouldReEmploy && overall.wouldRecommend

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center">
        <Loader2 size={24} className="animate-spin text-gray-400" />
      </div>
    )
  }

  if (error && !submitted) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center max-w-sm">
          <ShieldAlert size={32} className="text-red-400 mx-auto mb-3" />
          <p className="font-bold text-gray-700 mb-1">Link not valid</p>
          <p className="text-sm text-gray-500">{error}</p>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center max-w-sm">
          <CheckCircle size={32} className="text-green-500 mx-auto mb-3" />
          <p className="font-bold text-gray-700 mb-1">Thank you</p>
          <p className="text-sm text-gray-500">Your reference has been submitted. You can now close this page.</p>
        </div>
      </div>
    )
  }

  if (alreadyCompleted) {
    return (
      <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 text-center max-w-sm">
          <CheckCircle size={32} className="text-green-500 mx-auto mb-3" />
          <p className="font-bold text-gray-700 mb-1">Already submitted</p>
          <p className="text-sm text-gray-500">This reference has already been completed. Thank you.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9]">
      <div className="bg-[#1a3a6b] px-4 pt-10 pb-6">
        <p className="text-white/60 text-xs uppercase tracking-wide font-bold">Active School Organisation</p>
        <h1 className="text-white text-xl font-extrabold mt-1">Reference Request</h1>
        <p className="text-white/70 text-sm mt-2">
          {staffName} has listed you as a referee as part of our safer recruitment process. Please complete the form below as honestly and fully as you can — your answers are confidential and seen only by management.
        </p>
      </div>

      <div className="px-4 py-5 max-w-xl mx-auto flex flex-col gap-4 pb-10">
        <SectionCard title="About you">
          <TextField label={REFEREE_SECTION.jobTitle.question} value={referee.jobTitle ?? refereeName ?? ''} onChange={v => setReferee((p: Json) => ({ ...p, jobTitle: v }))} />
          <TextField label={REFEREE_SECTION.organisation.question} value={referee.organisation ?? ''} onChange={v => setReferee((p: Json) => ({ ...p, organisation: v }))} />
          <TextField label={REFEREE_SECTION.relationship.question} value={referee.relationship ?? ''} onChange={v => setReferee((p: Json) => ({ ...p, relationship: v }))} />
        </SectionCard>

        <SectionCard title="Employment / engagement details">
          <TextField label={EMPLOYMENT_SECTION.datesKnown.question} value={employment.datesKnown ?? ''} onChange={v => setEmployment((p: Json) => ({ ...p, datesKnown: v }))} />
          <TextField label={EMPLOYMENT_SECTION.positionHeld.question} value={employment.positionHeld ?? ''} onChange={v => setEmployment((p: Json) => ({ ...p, positionHeld: v }))} />
          <TextField label={EMPLOYMENT_SECTION.reasonForLeaving.question} value={employment.reasonForLeaving ?? ''} onChange={v => setEmployment((p: Json) => ({ ...p, reasonForLeaving: v }))} />
        </SectionCard>

        <SectionCard title="Conduct and reliability">
          <RatingField label={CONDUCT_SECTION.reliability.question} value={conduct.reliability ?? ''} onChange={v => setConduct((p: Json) => ({ ...p, reliability: v }))} />
          <RatingField label={CONDUCT_SECTION.workingWithChildren.question} value={conduct.workingWithChildren ?? ''} onChange={v => setConduct((p: Json) => ({ ...p, workingWithChildren: v }))} />
          <RatingField label={CONDUCT_SECTION.communication.question} value={conduct.communication ?? ''} onChange={v => setConduct((p: Json) => ({ ...p, communication: v }))} />
          <RatingField label={CONDUCT_SECTION.teamwork.question} value={conduct.teamwork ?? ''} onChange={v => setConduct((p: Json) => ({ ...p, teamwork: v }))} />
          <RatingField label={CONDUCT_SECTION.trustworthiness.question} value={conduct.trustworthiness ?? ''} onChange={v => setConduct((p: Json) => ({ ...p, trustworthiness: v }))} />
        </SectionCard>

        <SectionCard title="Safeguarding suitability">
          <YesNoField label={SAFEGUARDING_SECTION.suitabilityConcerns.question} value={safeguarding.suitabilityConcerns ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, suitabilityConcerns: v }))} />
          {safeguarding.suitabilityConcerns === 'Yes' && (
            <TextField label="Please give details" value={safeguarding.suitabilityConcernsDetail ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, suitabilityConcernsDetail: v }))} />
          )}
          <YesNoField label={SAFEGUARDING_SECTION.disciplinaryOrAllegations.question} value={safeguarding.disciplinaryOrAllegations ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, disciplinaryOrAllegations: v }))} />
          {safeguarding.disciplinaryOrAllegations === 'Yes' && (
            <TextField label="Please give details" value={safeguarding.disciplinaryOrAllegationsDetail ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, disciplinaryOrAllegationsDetail: v }))} />
          )}
          <YesNoField label={SAFEGUARDING_SECTION.informalConcerns.question} value={safeguarding.informalConcerns ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, informalConcerns: v }))} />
          {safeguarding.informalConcerns === 'Yes' && (
            <TextField label="Please give details" value={safeguarding.informalConcernsDetail ?? ''} onChange={v => setSafeguarding((p: Json) => ({ ...p, informalConcernsDetail: v }))} />
          )}
        </SectionCard>

        <SectionCard title="Overall">
          <YesNoField label={OVERALL_SECTION.wouldReEmploy.question} value={overall.wouldReEmploy ?? ''} onChange={v => setOverall((p: Json) => ({ ...p, wouldReEmploy: v }))} naOption />
          <YesNoField label={OVERALL_SECTION.wouldRecommend.question} value={overall.wouldRecommend ?? ''} onChange={v => setOverall((p: Json) => ({ ...p, wouldRecommend: v }))} />
          <TextField label={OVERALL_SECTION.additionalComments.question} value={overall.additionalComments ?? ''} onChange={v => setOverall((p: Json) => ({ ...p, additionalComments: v }))} />
        </SectionCard>

        {safeguardingConcern && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 text-xs text-amber-800">
            Thank you for flagging this. Someone from our safeguarding team may contact you directly to follow up.
          </div>
        )}

        <label className="flex items-start gap-2.5 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 cursor-pointer">
          <input type="checkbox" checked={declaration} onChange={e => setDeclaration(e.target.checked)} className="mt-0.5 w-4 h-4 accent-[#1a3a6b]" />
          <span className="text-sm text-gray-700">I confirm the information given above is true and accurate to the best of my knowledge.</span>
        </label>

        <button
          onClick={handleSubmit}
          disabled={!canSubmit || submitting}
          className="w-full bg-[#1a3a6b] text-white font-bold py-3.5 rounded-2xl text-sm disabled:opacity-40"
        >
          {submitting ? 'Submitting…' : 'Submit Reference'}
        </button>
        {error && <p className="text-sm text-red-600 text-center">{error}</p>}
      </div>
    </div>
  )
}
