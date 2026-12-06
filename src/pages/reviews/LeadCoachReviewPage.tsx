import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Save, CheckCircle, AlertTriangle, Heart } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../contexts/AuthContext'
import { Layout } from '../../components/layout/Layout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { SingleChoice, MultiChoice, ConfidenceScale, NotesBox, TextQuestion, ReviewSection } from './reviewFormControls'
import {
  INTRO_TEXT, SECTION1, SECTION2_SCHOOL, SECTION3, SECTION4, SECTION5, SECTION6,
  SECTION7, SECTION8, SECTION9, SECTION10, SECTION11, SECTION12,
} from '../../data/leadCoachReviewQuestions'
import type { School } from '../../types'

type Json = Record<string, any>

const EMPTY: Json = {}

export function LeadCoachReviewPage() {
  const { profile } = useAuth()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [reviewId, setReviewId] = useState<string | null>(null)
  const [term, setTerm] = useState<{ academic_year: string; semester_number: number } | null>(null)
  const [schools, setSchools] = useState<School[]>([])
  const [status, setStatus] = useState<'draft' | 'submitted'>('draft')
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<Date | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [step, setStep] = useState(0)

  const [experience, setExperience] = useState<Json>({ ...EMPTY })
  const [schoolAnswers, setSchoolAnswers] = useState<Record<string, Json>>({})
  const [team, setTeam] = useState<Json>({ ...EMPTY })
  const [development, setDevelopment] = useState<Json>({ ...EMPTY })
  const [curriculum, setCurriculum] = useState<Json>({ ...EMPTY })
  const [safety, setSafety] = useState<Json>({ confidence: {} })
  const [relationships, setRelationships] = useState<Json>({ ...EMPTY })
  const [management, setManagement] = useState<Json>({ ...EMPTY })
  const [app, setApp] = useState<Json>({ ...EMPTY })
  const [retention, setRetention] = useState<Json>({ ...EMPTY })
  const [development2, setDevelopment2] = useState<Json>({ ...EMPTY })
  const [feedback, setFeedback] = useState<Json>({ ...EMPTY })

  useEffect(() => {
    if (!profile) return
    async function load() {
      const [{ data: currentTerm }, { data: assignments }] = await Promise.all([
        supabase.from('academic_semesters').select('academic_year, semester_number').eq('is_current', true).maybeSingle(),
        supabase.from('staff_school_assignments').select('school:schools(*)').eq('staff_id', profile!.id),
      ])
      const resolvedTerm = currentTerm ?? { academic_year: String(new Date().getFullYear()), semester_number: 1 }
      setTerm(resolvedTerm)
      const schoolList = ((assignments ?? []).map((a: any) => a.school).filter(Boolean)) as School[]
      setSchools(schoolList)

      const { data: existing } = await supabase.from('lead_coach_reviews').select('*')
        .eq('coach_id', profile!.id)
        .eq('academic_year', resolvedTerm.academic_year)
        .eq('semester_number', resolvedTerm.semester_number)
        .maybeSingle()

      if (existing) {
        setReviewId(existing.id)
        setStatus(existing.status)
        setExperience(existing.section_experience ?? {})
        setTeam(existing.section_team ?? {})
        setDevelopment(existing.section_development ?? {})
        setCurriculum(existing.section_curriculum ?? {})
        setSafety(existing.section_safety ?? { confidence: {} })
        setRelationships(existing.section_relationships ?? {})
        setManagement(existing.section_management ?? {})
        setApp(existing.section_app ?? {})
        setRetention(existing.section_retention ?? {})
        setDevelopment2(existing.section_development2 ?? {})
        setFeedback(existing.section_feedback ?? {})

        const { data: schoolRows } = await supabase.from('lead_coach_review_schools').select('*').eq('review_id', existing.id)
        const map: Record<string, Json> = {}
        for (const row of schoolRows ?? []) map[row.school_id] = row.answers ?? {}
        setSchoolAnswers(map)
      }
      setLoading(false)
    }
    load()
  }, [profile])

  const steps = useMemo(() => {
    const base = ['intro', 'experience', ...schools.map(s => `school:${s.id}`), 'team', 'development', 'curriculum', 'safety', 'relationships', 'management', 'app', 'retention', 'development2', 'feedback', 'review']
    return base
  }, [schools])

  const current = steps[step]

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [step])

  async function saveDraft(markSubmitted = false) {
    if (!profile || !term) return
    setSaving(true)

    const flags = {
      flag_safety_concern: Object.values(safety.confidence ?? {}).includes('Not confident')
        || (safety.everythingNeeded === 'I have concerns I would like to discuss.'),
      flag_low_confidence: ['Feeling overwhelmed at times.', 'Unsure whether the role is right for me.', 'I would like to discuss my role.'].includes(experience.feeling),
      flag_considering_leaving: ['Considering leaving.', 'Planning to leave.', 'Prefer to discuss privately.'].includes(retention.continuing),
      flag_wants_meeting: feedback.meeting && feedback.meeting !== 'No, I am happy at present.',
    }

    const payload = {
      coach_id: profile.id,
      academic_year: term.academic_year,
      semester_number: term.semester_number,
      status: markSubmitted ? 'submitted' : status,
      section_experience: experience,
      section_team: team,
      section_development: development,
      section_curriculum: curriculum,
      section_safety: safety,
      section_relationships: relationships,
      section_management: management,
      section_app: app,
      section_retention: retention,
      section_development2: development2,
      section_feedback: feedback,
      ...flags,
      updated_at: new Date().toISOString(),
      ...(markSubmitted ? { submitted_at: new Date().toISOString() } : {}),
    }

    let id = reviewId
    if (id) {
      await supabase.from('lead_coach_reviews').update(payload).eq('id', id)
    } else {
      const { data, error } = await supabase.from('lead_coach_reviews').insert(payload).select().single()
      if (error) { setSaving(false); return }
      id = data.id
      setReviewId(id)
    }

    // Save per-school answers
    for (const school of schools) {
      const answers = schoolAnswers[school.id]
      if (!answers) continue
      await supabase.from('lead_coach_review_schools').upsert({
        review_id: id, school_id: school.id, answers,
      }, { onConflict: 'review_id,school_id' })
    }

    if (markSubmitted) {
      setStatus('submitted')

      const { data: managers } = await supabase
        .from('profiles')
        .select('id')
        .in('role', ['director', 'operations_manager', 'area_lead'])

      const flagNote = flags.flag_safety_concern || flags.flag_low_confidence || flags.flag_considering_leaving || flags.flag_wants_meeting
        ? ' — flagged for your attention'
        : ''

      const notifs = (managers ?? [])
        .filter((m: { id: string }) => m.id !== profile.id)
        .map((m: { id: string }) => ({
          user_id: m.id,
          type: 'lead_coach_review',
          title: 'Termly review submitted',
          body: `${profile.full_name} submitted their termly review${flagNote}`,
          related_id: id,
        }))

      if (notifs.length > 0) await supabase.from('notifications').insert(notifs)
    }
    setSavedAt(new Date())
    setSaving(false)
  }

  async function handleNext() {
    await saveDraft(false)
    if (step < steps.length - 1) setStep(s => s + 1)
  }

  async function handleSubmit() {
    await saveDraft(true)
    setSubmitted(true)
  }

  function updateSchool(schoolId: string, patch: Json) {
    setSchoolAnswers(prev => ({ ...prev, [schoolId]: { ...prev[schoolId], ...patch } }))
  }

  if (!profile) return null
  if (loading) return <Layout title="Termly Review" showBack><p className="text-center text-gray-400 py-12">Loading…</p></Layout>

  if (status === 'submitted' && !submitted) {
    return (
      <Layout title="Termly Review" showBack>
        <div className="px-4 pt-10 flex flex-col items-center text-center gap-3">
          <CheckCircle size={40} className="text-green-500" />
          <p className="font-extrabold text-[#1a3a6b] text-lg">Review already submitted</p>
          <p className="text-sm text-gray-500 max-w-sm">
            You've already submitted your termly review for this term. Thank you — if anything's changed, speak to your Senior Lead.
          </p>
          <Button variant="secondary" onClick={() => navigate('/my-reviews')}>View my past reviews</Button>
        </div>
      </Layout>
    )
  }

  if (submitted) {
    return (
      <Layout title="Termly Review" showBack>
        <div className="px-4 pt-10 flex flex-col items-center text-center gap-3">
          <CheckCircle size={40} className="text-green-500" />
          <p className="font-extrabold text-[#1a3a6b] text-lg">Thank you</p>
          <p className="text-sm text-gray-500 max-w-sm">
            Your termly review has been submitted. We really appreciate you taking the time to share this with us.
          </p>
          <Button onClick={() => navigate('/my-area')}>Back to My Area</Button>
        </div>
      </Layout>
    )
  }

  const progressPct = Math.round(((step + 1) / steps.length) * 100)

  return (
    <Layout title="Termly Review" showBack>
      <div className="px-4 pt-4 pb-10 max-w-2xl mx-auto w-full flex flex-col gap-4">

        {/* Progress bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-[#1a3a6b] rounded-full transition-all" style={{ width: `${progressPct}%` }} />
          </div>
          <span className="text-xs text-gray-400 shrink-0">{step + 1}/{steps.length}</span>
        </div>
        {savedAt && <p className="text-xs text-green-600 -mt-2">Draft saved {savedAt.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>}

        {/* ── Intro ── */}
        {current === 'intro' && (
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Heart size={18} className="text-[#1a3a6b]" />
              <p className="font-extrabold text-[#1a3a6b] text-lg">Lead Coach Termly Review</p>
            </div>
            <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{INTRO_TEXT}</p>
            <p className="text-xs text-gray-400 mt-3">Takes about 10 minutes. You can save your progress and come back later.</p>
            <p className="text-sm font-semibold text-gray-700 mt-3">{profile.full_name}</p>
          </Card>
        )}

        {/* ── Section 1 ── */}
        {current === 'experience' && (
          <ReviewSection title="Your overall experience">
            <SingleChoice question={SECTION1.feeling.question} options={SECTION1.feeling.options}
              value={experience.feeling ?? ''} onChange={v => setExperience((p: Json) => ({ ...p, feeling: v }))} />
            <MultiChoice question={SECTION1.enjoy.question} options={SECTION1.enjoy.options}
              value={experience.enjoy ?? []} onChange={v => setExperience((p: Json) => ({ ...p, enjoy: v }))} />
            {(experience.enjoy ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={experience.enjoyOther ?? ''} onChange={v => setExperience((p: Json) => ({ ...p, enjoyOther: v }))} />
            )}
            <NotesBox value={experience.notes ?? ''} onChange={v => setExperience((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 2 — per school ── */}
        {current.startsWith('school:') && (() => {
          const schoolId = current.replace('school:', '')
          const school = schools.find(s => s.id === schoolId)
          const ans: Json = schoolAnswers[schoolId] ?? {}
          return (
            <ReviewSection title="Your classes" subtitle={school?.name}>
              <SingleChoice question={SECTION2_SCHOOL.running.question} options={SECTION2_SCHOOL.running.options}
                value={ans.running ?? ''} onChange={v => updateSchool(schoolId, { running: v })} />
              <MultiChoice question={SECTION2_SCHOOL.workingWell.question} options={SECTION2_SCHOOL.workingWell.options}
                value={ans.workingWell ?? []} onChange={v => updateSchool(schoolId, { workingWell: v })} />
              <MultiChoice question={SECTION2_SCHOOL.challenges.question} options={SECTION2_SCHOOL.challenges.options}
                exclusiveOptions={SECTION2_SCHOOL.challenges.exclusive}
                value={ans.challenges ?? []} onChange={v => updateSchool(schoolId, { challenges: v })} />
              {(ans.challenges ?? []).includes('Other.') && (
                <NotesBox label="Please tell us more" value={ans.challengesOther ?? ''} onChange={v => updateSchool(schoolId, { challengesOther: v })} />
              )}
              <NotesBox value={ans.notes ?? ''} onChange={v => updateSchool(schoolId, { notes: v })} />
            </ReviewSection>
          )
        })()}

        {/* ── Section 3 ── */}
        {current === 'team' && (
          <ReviewSection title="Your coaching team">
            <SingleChoice question={SECTION3.teamwork.question} options={SECTION3.teamwork.options}
              value={team.teamwork ?? ''} onChange={v => setTeam((p: Json) => ({ ...p, teamwork: v }))} />
            <SingleChoice question={SECTION3.confidenceInTeam.question} options={SECTION3.confidenceInTeam.options}
              value={team.confidenceInTeam ?? ''} onChange={v => setTeam((p: Json) => ({ ...p, confidenceInTeam: v }))} />
            <MultiChoice question={SECTION3.improve.question} options={SECTION3.improve.options}
              exclusiveOptions={SECTION3.improve.exclusive}
              value={team.improve ?? []} onChange={v => setTeam((p: Json) => ({ ...p, improve: v }))} />
            {(team.improve ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={team.improveOther ?? ''} onChange={v => setTeam((p: Json) => ({ ...p, improveOther: v }))} />
            )}
            <SingleChoice question={SECTION3.comfortableGivingFeedback.question} options={SECTION3.comfortableGivingFeedback.options}
              value={team.comfortableGivingFeedback ?? ''} onChange={v => setTeam((p: Json) => ({ ...p, comfortableGivingFeedback: v }))} />
            <NotesBox value={team.notes ?? ''} onChange={v => setTeam((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 4 ── */}
        {current === 'development' && (
          <ReviewSection title="Confidence and professional development">
            <MultiChoice question={SECTION4.confidentAreas.question} options={SECTION4.confidentAreas.options}
              value={development.confidentAreas ?? []} onChange={v => setDevelopment((p: Json) => ({ ...p, confidentAreas: v }))} />
            <MultiChoice question={SECTION4.trainingNeeds.question} options={SECTION4.trainingNeeds.options}
              exclusiveOptions={SECTION4.trainingNeeds.exclusive}
              value={development.trainingNeeds ?? []} onChange={v => setDevelopment((p: Json) => ({ ...p, trainingNeeds: v }))} />
            {(development.trainingNeeds ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={development.trainingNeedsOther ?? ''} onChange={v => setDevelopment((p: Json) => ({ ...p, trainingNeedsOther: v }))} />
            )}
            <SingleChoice question={SECTION4.trainingFormat.question} options={SECTION4.trainingFormat.options}
              value={development.trainingFormat ?? ''} onChange={v => setDevelopment((p: Json) => ({ ...p, trainingFormat: v }))} />
            <NotesBox value={development.notes ?? ''} onChange={v => setDevelopment((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 5 ── */}
        {current === 'curriculum' && (
          <ReviewSection title="Session planning and curriculum">
            <SingleChoice question={SECTION5.sessionStructure.question} options={SECTION5.sessionStructure.options}
              value={curriculum.sessionStructure ?? ''} onChange={v => setCurriculum((p: Json) => ({ ...p, sessionStructure: v }))} />
            <SingleChoice question={SECTION5.ukagAwards.question} options={SECTION5.ukagAwards.options}
              value={curriculum.ukagAwards ?? ''} onChange={v => setCurriculum((p: Json) => ({ ...p, ukagAwards: v }))} />
            {curriculum.ukagAwards === 'Other.' && (
              <NotesBox label="Please tell us more" value={curriculum.ukagAwardsOther ?? ''} onChange={v => setCurriculum((p: Json) => ({ ...p, ukagAwardsOther: v }))} />
            )}
            <SingleChoice question={SECTION5.equipment.question} options={SECTION5.equipment.options}
              value={curriculum.equipment ?? ''} onChange={v => setCurriculum((p: Json) => ({ ...p, equipment: v }))} />
            <NotesBox value={curriculum.notes ?? ''} onChange={v => setCurriculum((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 6 ── */}
        {current === 'safety' && (
          <ReviewSection title="Safety, first aid and safeguarding">
            <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 flex items-start gap-2">
              <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
              <p className="text-xs text-red-700">Urgent safeguarding or safety concerns must be reported immediately through our usual reporting procedures — not through this review alone.</p>
            </div>
            <ConfidenceScale question="How confident are you in managing the following?" items={SECTION6.confidenceItems}
              value={safety.confidence ?? {}} onChange={v => setSafety((p: Json) => ({ ...p, confidence: v }))} />
            <SingleChoice question={SECTION6.everythingNeeded.question} options={SECTION6.everythingNeeded.options}
              value={safety.everythingNeeded ?? ''} onChange={v => setSafety((p: Json) => ({ ...p, everythingNeeded: v }))} />
            <NotesBox value={safety.notes ?? ''} onChange={v => setSafety((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 7 ── */}
        {current === 'relationships' && (
          <ReviewSection title="School and parent relationships">
            <SingleChoice question={SECTION7.relationshipWithStaff.question} options={SECTION7.relationshipWithStaff.options}
              value={relationships.relationshipWithStaff ?? ''} onChange={v => setRelationships((p: Json) => ({ ...p, relationshipWithStaff: v }))} />
            <MultiChoice question={SECTION7.schoolDifficulties.question} options={SECTION7.schoolDifficulties.options}
              exclusiveOptions={SECTION7.schoolDifficulties.exclusive}
              value={relationships.schoolDifficulties ?? []} onChange={v => setRelationships((p: Json) => ({ ...p, schoolDifficulties: v }))} />
            {(relationships.schoolDifficulties ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={relationships.schoolDifficultiesOther ?? ''} onChange={v => setRelationships((p: Json) => ({ ...p, schoolDifficultiesOther: v }))} />
            )}
            <SingleChoice question={SECTION7.parentCommunication.question} options={SECTION7.parentCommunication.options}
              value={relationships.parentCommunication ?? ''} onChange={v => setRelationships((p: Json) => ({ ...p, parentCommunication: v }))} />
            <NotesBox value={relationships.notes ?? ''} onChange={v => setRelationships((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 8 ── */}
        {current === 'management' && (
          <ReviewSection title="Management and communication">
            <SingleChoice question={SECTION8.supported.question} options={SECTION8.supported.options}
              value={management.supported ?? ''} onChange={v => setManagement((p: Json) => ({ ...p, supported: v }))} />
            <MultiChoice question={SECTION8.communication.question} options={SECTION8.communication.options}
              value={management.communication ?? []} onChange={v => setManagement((p: Json) => ({ ...p, communication: v }))} />
            <SingleChoice question={SECTION8.comfortableRaisingConcerns.question} options={SECTION8.comfortableRaisingConcerns.options}
              value={management.comfortableRaisingConcerns ?? ''} onChange={v => setManagement((p: Json) => ({ ...p, comfortableRaisingConcerns: v }))} />
            <NotesBox value={management.notes ?? ''} onChange={v => setManagement((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 9 ── */}
        {current === 'app' && (
          <ReviewSection title="Staff app and administration">
            <SingleChoice question={SECTION9.appEase.question} options={SECTION9.appEase.options}
              value={app.appEase ?? ''} onChange={v => setApp((p: Json) => ({ ...p, appEase: v }))} />
            <MultiChoice question={SECTION9.improveAreas.question} options={SECTION9.improveAreas.options}
              exclusiveOptions={SECTION9.improveAreas.exclusive}
              value={app.improveAreas ?? []} onChange={v => setApp((p: Json) => ({ ...p, improveAreas: v }))} />
            {(app.improveAreas ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={app.improveAreasOther ?? ''} onChange={v => setApp((p: Json) => ({ ...p, improveAreasOther: v }))} />
            )}
            <NotesBox value={app.notes ?? ''} onChange={v => setApp((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 10 ── */}
        {current === 'retention' && (
          <ReviewSection title="Working arrangements and retention">
            <MultiChoice question={SECTION10.workingArrangements.question} options={SECTION10.workingArrangements.options}
              value={retention.workingArrangements ?? []} onChange={v => setRetention((p: Json) => ({ ...p, workingArrangements: v }))} />
            <SingleChoice question={SECTION10.continuing.question} options={SECTION10.continuing.options}
              value={retention.continuing ?? ''} onChange={v => setRetention((p: Json) => ({ ...p, continuing: v }))} />
            <MultiChoice question={SECTION10.encourage.question} options={SECTION10.encourage.options}
              exclusiveOptions={SECTION10.encourage.exclusive}
              value={retention.encourage ?? []} onChange={v => setRetention((p: Json) => ({ ...p, encourage: v }))} />
            {(retention.encourage ?? []).includes('Other.') && (
              <NotesBox label="Please tell us more" value={retention.encourageOther ?? ''} onChange={v => setRetention((p: Json) => ({ ...p, encourageOther: v }))} />
            )}
            <NotesBox value={retention.notes ?? ''} onChange={v => setRetention((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 11 ── */}
        {current === 'development2' && (
          <ReviewSection title="Future development">
            <MultiChoice question={SECTION11.opportunities.question} options={SECTION11.opportunities.options}
              exclusiveOptions={SECTION11.opportunities.exclusive}
              value={development2.opportunities ?? []} onChange={v => setDevelopment2((p: Json) => ({ ...p, opportunities: v }))} />
            <NotesBox value={development2.notes ?? ''} onChange={v => setDevelopment2((p: Json) => ({ ...p, notes: v }))} />
          </ReviewSection>
        )}

        {/* ── Section 12 ── */}
        {current === 'feedback' && (
          <ReviewSection title="Your feedback and suggestions">
            <TextQuestion question={SECTION12.doesWell} value={feedback.doesWell ?? ''} onChange={v => setFeedback((p: Json) => ({ ...p, doesWell: v }))} />
            <TextQuestion question={SECTION12.oneChange} value={feedback.oneChange ?? ''} onChange={v => setFeedback((p: Json) => ({ ...p, oneChange: v }))} />
            <TextQuestion question={SECTION12.couldDoBetter} value={feedback.couldDoBetter ?? ''} onChange={v => setFeedback((p: Json) => ({ ...p, couldDoBetter: v }))} />
            <TextQuestion question={SECTION12.anythingElse} value={feedback.anythingElse ?? ''} onChange={v => setFeedback((p: Json) => ({ ...p, anythingElse: v }))} />
            <SingleChoice question={SECTION12.meeting.question} options={SECTION12.meeting.options}
              value={feedback.meeting ?? ''} onChange={v => setFeedback((p: Json) => ({ ...p, meeting: v }))} />
          </ReviewSection>
        )}

        {/* ── Final review/submit ── */}
        {current === 'review' && (
          <Card>
            <p className="font-extrabold text-[#1a3a6b] text-lg mb-2">Ready to submit?</p>
            <p className="text-sm text-gray-600 mb-4">
              Once submitted, your review goes to management. You can still look back at it afterwards from "My Reviews".
            </p>
            <Button onClick={handleSubmit} disabled={saving} fullWidth>
              {saving ? 'Submitting…' : 'Submit my review'}
            </Button>
          </Card>
        )}

        {/* Nav */}
        <div className="flex gap-2 mt-2">
          {step > 0 && (
            <Button variant="secondary" onClick={() => setStep(s => s - 1)} className="flex-1">
              <ChevronLeft size={16} /> Back
            </Button>
          )}
          {current !== 'review' && (
            <Button onClick={handleNext} disabled={saving} className="flex-1">
              {saving ? 'Saving…' : <>Next <ChevronRight size={16} /></>}
            </Button>
          )}
        </div>
        {current !== 'review' && (
          <button onClick={() => saveDraft(false).then(() => navigate('/my-area'))} className="flex items-center justify-center gap-1.5 text-xs text-gray-400 mt-1">
            <Save size={12} /> Save and finish later
          </button>
        )}
      </div>
    </Layout>
  )
}
