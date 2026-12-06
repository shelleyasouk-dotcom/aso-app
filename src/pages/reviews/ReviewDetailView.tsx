import { Card } from '../../components/ui/Card'
import {
  SECTION1, SECTION2_SCHOOL, SECTION3, SECTION4, SECTION5, SECTION6,
  SECTION7, SECTION8, SECTION9, SECTION10, SECTION11, SECTION12,
} from '../../data/leadCoachReviewQuestions'
import type { LeadCoachReview, LeadCoachReviewSchool } from '../../types'

type Json = Record<string, any>

function Answer({ label, value }: { label: string; value: string | string[] | undefined }) {
  if (value == null || (Array.isArray(value) && value.length === 0) || value === '') return null
  return (
    <div className="py-1.5 border-b border-gray-50 last:border-0">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="text-sm text-gray-800 font-medium">{Array.isArray(value) ? value.join(', ') : value}</p>
    </div>
  )
}

function Notes({ value }: { value: string | undefined }) {
  if (!value?.trim()) return null
  return <p className="text-xs text-gray-500 italic mt-1.5 bg-gray-50 rounded-lg px-2.5 py-1.5">"{value}"</p>
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <p className="font-bold text-[#1a3a6b] text-sm mb-1">{title}</p>
      {children}
    </Card>
  )
}

export function ReviewDetailView({ review, schoolAnswers }: { review: LeadCoachReview; schoolAnswers: LeadCoachReviewSchool[] }) {
  const exp: Json = review.section_experience ?? {}
  const team: Json = review.section_team ?? {}
  const dev: Json = review.section_development ?? {}
  const cur: Json = review.section_curriculum ?? {}
  const safety: Json = review.section_safety ?? {}
  const rel: Json = review.section_relationships ?? {}
  const mgmt: Json = review.section_management ?? {}
  const app: Json = review.section_app ?? {}
  const ret: Json = review.section_retention ?? {}
  const dev2: Json = review.section_development2 ?? {}
  const fb: Json = review.section_feedback ?? {}

  return (
    <div className="flex flex-col gap-3">
      <SectionCard title="Your overall experience">
        <Answer label={SECTION1.feeling.question} value={exp.feeling} />
        <Answer label={SECTION1.enjoy.question} value={exp.enjoy} />
        <Notes value={exp.notes} />
      </SectionCard>

      {schoolAnswers.map(sa => (
        <SectionCard key={sa.id} title={`Your classes — ${sa.school?.name ?? ''}`}>
          <Answer label={SECTION2_SCHOOL.running.question} value={(sa.answers as Json).running} />
          <Answer label={SECTION2_SCHOOL.workingWell.question} value={(sa.answers as Json).workingWell} />
          <Answer label={SECTION2_SCHOOL.challenges.question} value={(sa.answers as Json).challenges} />
          <Notes value={(sa.answers as Json).notes} />
        </SectionCard>
      ))}

      <SectionCard title="Your coaching team">
        <Answer label={SECTION3.teamwork.question} value={team.teamwork} />
        <Answer label={SECTION3.confidenceInTeam.question} value={team.confidenceInTeam} />
        <Answer label={SECTION3.improve.question} value={team.improve} />
        <Answer label={SECTION3.comfortableGivingFeedback.question} value={team.comfortableGivingFeedback} />
        <Notes value={team.notes} />
      </SectionCard>

      <SectionCard title="Confidence and professional development">
        <Answer label={SECTION4.confidentAreas.question} value={dev.confidentAreas} />
        <Answer label={SECTION4.trainingNeeds.question} value={dev.trainingNeeds} />
        <Answer label={SECTION4.trainingFormat.question} value={dev.trainingFormat} />
        <Notes value={dev.notes} />
      </SectionCard>

      <SectionCard title="Session planning and curriculum">
        <Answer label={SECTION5.sessionStructure.question} value={cur.sessionStructure} />
        <Answer label={SECTION5.ukagAwards.question} value={cur.ukagAwards} />
        <Answer label={SECTION5.equipment.question} value={cur.equipment} />
        <Notes value={cur.notes} />
      </SectionCard>

      <SectionCard title="Safety, first aid and safeguarding">
        {Object.entries((safety.confidence as Json) ?? {}).map(([item, v]) => (
          <Answer key={item} label={item} value={v as string} />
        ))}
        <Answer label={SECTION6.everythingNeeded.question} value={safety.everythingNeeded} />
        <Notes value={safety.notes} />
      </SectionCard>

      <SectionCard title="School and parent relationships">
        <Answer label={SECTION7.relationshipWithStaff.question} value={rel.relationshipWithStaff} />
        <Answer label={SECTION7.schoolDifficulties.question} value={rel.schoolDifficulties} />
        <Answer label={SECTION7.parentCommunication.question} value={rel.parentCommunication} />
        <Notes value={rel.notes} />
      </SectionCard>

      <SectionCard title="Management and communication">
        <Answer label={SECTION8.supported.question} value={mgmt.supported} />
        <Answer label={SECTION8.communication.question} value={mgmt.communication} />
        <Answer label={SECTION8.comfortableRaisingConcerns.question} value={mgmt.comfortableRaisingConcerns} />
        <Notes value={mgmt.notes} />
      </SectionCard>

      <SectionCard title="Staff app and administration">
        <Answer label={SECTION9.appEase.question} value={app.appEase} />
        <Answer label={SECTION9.improveAreas.question} value={app.improveAreas} />
        <Notes value={app.notes} />
      </SectionCard>

      <SectionCard title="Working arrangements and retention">
        <Answer label={SECTION10.workingArrangements.question} value={ret.workingArrangements} />
        <Answer label={SECTION10.continuing.question} value={ret.continuing} />
        <Answer label={SECTION10.encourage.question} value={ret.encourage} />
        <Notes value={ret.notes} />
      </SectionCard>

      <SectionCard title="Future development">
        <Answer label={SECTION11.opportunities.question} value={dev2.opportunities} />
        <Notes value={dev2.notes} />
      </SectionCard>

      <SectionCard title="Feedback and suggestions">
        <Answer label={SECTION12.doesWell} value={fb.doesWell} />
        <Answer label={SECTION12.oneChange} value={fb.oneChange} />
        <Answer label={SECTION12.couldDoBetter} value={fb.couldDoBetter} />
        <Answer label={SECTION12.anythingElse} value={fb.anythingElse} />
        <Answer label={SECTION12.meeting.question} value={fb.meeting} />
      </SectionCard>
    </div>
  )
}
