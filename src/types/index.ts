export type Role =
  | 'director'
  | 'operations_manager'
  | 'operations_assistant'
  | 'area_lead'
  | 'senior_lead_coach'
  | 'lead_coach'
  | 'assistant_coach'
  | 'junior_coach'
  | 'outreach_worker'
  | 'marketing_assistant'
  | 'media_tech'
  | 'school'
  | 'parent'

export interface Profile {
  id: string
  email: string
  full_name: string
  role: Role
  area?: string
  areas?: string[]
  photo_url?: string
  phone?: string
  dbs_number?: string
  dbs_expiry?: string
  safeguarding_expiry?: string
  first_aid_expiry?: string
  can_clock_anywhere?: boolean
  can_post_announcements?: boolean
  can_approve_safeguarding?: boolean
  can_issue_contracts?: boolean
  onboarding_required?: boolean
  onboarding_status?: string
  terms_agreed_at?: string | null
  school_id?: string | null
  is_archived?: boolean
  archived_at?: string | null
  archived_by?: string | null
  contract_signed_at?: string | null
  contract_version?: string | null
  created_at: string
}

export interface OrgDocument {
  id: string
  title: string
  description: string | null
  category: string
  file_path: string
  file_name: string
  file_size: number | null
  uploaded_by: string
  created_at: string
  uploader?: Profile
}

export interface CoachCertificate {
  id: string
  coach_id: string
  title: string
  file_path: string | null
  issued_date: string | null
  expiry_date: string | null
  created_at: string
}

export interface School {
  id: string
  name: string
  address: string
  area: string
  session_day: string
  session_time: string
  created_at: string
  // Portal fields (added via school_portal.sql migration)
  headteacher_name?: string | null
  contact_name?: string | null
  contact_email?: string | null
  contact_phone?: string | null
  dsl_name?: string | null
  dsl_email?: string | null
  dsl_phone?: string | null
  ddsl_name?: string | null
  ddsl_email?: string | null
  ddsl_phone?: string | null
  // KCSIE 2026 safeguarding interface fields
  safeguarding_out_of_hours?: string | null
  child_protection_policy_received?: boolean | null
  medical_emergency_process?: string | null
  lado_pathway?: string | null
  secure_info_method?: string | null
  aso_pack_shared_at?: string | null
  mat_name?: string | null
  school_type?: string | null
  region?: string | null
  area_lead_id?: string | null
  facility_form_completed?: boolean
  updated_at?: string
  wix_booking_url?: string | null
  // Hall hire invoicing — only set for schools that charge ASO for hall hire
  hire_charge?: number | null // default rate per session, used when a term has no rate override
  bank_account_name?: string | null
  bank_sort_code?: string | null
  bank_account_number?: string | null
}

export interface SchoolHireTerm {
  id: string
  school_id: string
  label: string
  start_date: string
  end_date: string
  hire_days: string | null
  weeks_confirmed: number | null
  rate: number | null
  notes: string | null
  created_at: string
}

export interface InvoiceSettings {
  id: number
  company_name: string
  company_number: string | null
  registered_address: string | null
  bank_account_name: string | null
  bank_sort_code: string | null
  bank_account_number: string | null
  default_rate: number
  footer_note: string | null
  updated_at: string
}

export type PpInvoiceStatus = 'draft' | 'sent' | 'paid'

export interface PpInvoiceLine {
  id: string
  invoice_id: string
  child_id: string | null
  child_name: string
  sessions_count: number
  rate: number
  amount: number
}

export interface PpInvoice {
  id: string
  school_id: string
  invoice_number: string
  period_start: string
  period_end: string
  rate_per_session: number
  total_amount: number
  status: PpInvoiceStatus
  sent_at: string | null
  paid_at: string | null
  created_by: string | null
  created_at: string
  school?: Pick<School, 'id' | 'name' | 'address'>
  lines?: PpInvoiceLine[]
}

export type SchoolInvoiceStatus = 'pending' | 'queried' | 'approved' | 'paid'

export interface SchoolInvoice {
  id: string
  school_id: string
  hire_term_id: string | null
  month: string // 'YYYY-MM' — kept for the bank export filename
  period_start: string | null
  period_end: string | null
  period_label: string | null
  expected_amount: number | null
  sessions_held: number | null
  sessions_agreed: number | null
  invoiced_amount: number
  approved_amount: number
  status: SchoolInvoiceStatus
  file_path: string | null
  notes: string | null
  uploaded_by: string | null
  reviewed_by: string | null
  reviewed_at: string | null
  queried_at: string | null
  queried_by: string | null
  paid_at: string | null
  created_at: string
  school?: Pick<School, 'id' | 'name' | 'bank_account_name' | 'bank_sort_code' | 'bank_account_number'>
  reviewer?: { full_name: string }
}

export interface StaffSchoolAssignment {
  id: string
  staff_id: string
  school_id: string
  is_lead: boolean
  school?: School
  staff?: Profile
}

export interface Child {
  id: string
  full_name: string
  date_of_birth: string | null
  contact_email: string | null
  contact_phone: string | null
  parent_name: string | null
  parent_relationship: string | null
  year_group: string | null
  additional_needs: string | null
  photo_permission: boolean | null
  first_aid_consent: boolean | null
  secondary_contact_name: string | null
  secondary_contact_phone: string | null
  secondary_contact_relationship: string | null
  tertiary_contact_name: string | null
  tertiary_contact_phone: string | null
  tertiary_contact_relationship: string | null
  school_id: string
  assigned_coach_id: string | null
  is_active: boolean
  created_at: string
  school?: School
  assigned_coach?: Profile
  is_funded_place?: boolean
  funded_reason?: string | null
  funded_rate?: number | null
}

export interface Announcement {
  id: string
  title: string
  body: string | null
  link_url: string | null
  link_label: string | null
  area: string | null
  is_pinned: boolean
  created_by: string
  created_at: string
  author?: Profile
}

export interface ClockRecord {
  id: string
  staff_id: string
  school_id: string | null
  location_override?: string | null
  clock_in: string
  clock_out: string | null
  session_date?: string | null
  session_role?: string | null
  created_at: string
  staff?: Profile
  school?: School
}

export type ExpenseType = 'mileage' | 'travel' | 'other'
export type ExpenseStatus = 'pending' | 'approved' | 'rejected'

export interface Expense {
  id: string
  staff_id: string
  date: string
  type: ExpenseType
  description: string
  miles: number | null
  amount: number
  status: ExpenseStatus
  approved_by: string | null
  approved_at: string | null
  admin_note: string | null
  created_at: string
  staff?: Profile
  approver?: Profile
}

export interface SessionRegister {
  id: string
  school_id: string
  session_date: string
  lead_coach_id: string
  notes: string | null
  created_at: string
  school?: School
  lead_coach?: Profile
  entries?: RegisterEntry[]
}

export interface RegisterEntry {
  id: string
  register_id: string
  child_id: string
  present: boolean
  child?: Child
}

export type AwardLevel =
  | 'none'
  | 'ukag_level_1'
  | 'ukag_level_2'
  | 'ukag_level_3'
  | 'ukag_level_4'
  | 'ukag_level_5'

export const AWARD_LEVEL_LABELS: Record<AwardLevel, string> = {
  none: 'No Award',
  ukag_level_1: 'UKAG Level 1',
  ukag_level_2: 'UKAG Level 2',
  ukag_level_3: 'UKAG Level 3',
  ukag_level_4: 'UKAG Level 4',
  ukag_level_5: 'UKAG Level 5',
}

export interface ChildAward {
  id: string
  child_id: string
  level: AwardLevel
  awarded_by: string
  awarded_at: string
  notes: string | null
  child?: Child
  awarded_by_profile?: Profile
}

export type AbsenceType = 'sick' | 'annual_leave' | 'personal' | 'emergency' | 'training' | 'other'
export type AbsenceStatus = 'pending' | 'approved' | 'rejected'

export interface Absence {
  id: string
  staff_id: string
  date_from: string
  date_to: string
  type: AbsenceType
  reason: string | null
  status: AbsenceStatus
  reviewed_by: string | null
  reviewed_at: string | null
  reviewer_note: string | null
  created_at: string
  staff?: Profile
  reviewer?: Profile
}

export interface AppNotification {
  id: string
  user_id: string
  title: string
  body: string | null
  type: string
  related_id: string | null
  read: boolean
  created_at: string
}

export type OnboardingDocCategory = 'contract' | 'right_to_work' | 'reference' | 'certificate' | 'dbs' | 'other'

export interface StaffDocument {
  id: string
  staff_id: string
  title: string
  category: OnboardingDocCategory
  file_path: string
  file_name: string
  uploaded_by: string
  notes: string | null
  created_at: string
  uploader?: Profile
}

// prospect → initial_sent → following_up → interested (amber) / onboarded (green) / do_not_contact (red)
export type ContractType = 'employee' | 'self_employed' | 'zero_hours' | 'casual'
export type PayFrequency = 'hourly' | 'per_session' | 'monthly' | 'weekly'

export interface StaffPersonal {
  staff_id: string
  date_of_birth: string | null
  address_line1: string | null
  address_line2: string | null
  address_city: string | null
  address_postcode: string | null
  ni_number: string | null
  bank_account_name: string | null
  bank_name: string | null
  bank_sort_code: string | null
  bank_account_number: string | null
  ec1_name: string | null
  ec1_relationship: string | null
  ec1_phone: string | null
  ec2_name: string | null
  ec2_relationship: string | null
  ec2_phone: string | null
  additional_needs: string | null
  updated_at: string
}

export interface StaffEmployment {
  staff_id: string
  contract_type: ContractType | null
  contract_start_date: string | null
  contract_end_date: string | null
  pay_rate: number | null
  pay_frequency: PayFrequency | null
  utr_number: string | null
  tax_code: string | null
  admin_notes: string | null
  updated_at: string
  updated_by: string | null
}

// Matches the Schools Acquisition SOP v2.2 — main statuses track stage 1-7
// progress, side statuses can apply at any point instead.
export type CrmStatus =
  | 'prospect'
  | 'in_contact'
  | 'school_interested'
  | 'demand_check_underway'
  | 'demand_validated'
  | 'agreement_secured'
  | 'launch_prep_underway'
  | 'bookings_open'
  | 'launch_confirmed'
  | 'live'
  | 'not_now'
  | 'has_provider'
  | 'opted_out'
  | 'undeliverable'
  | 'trust_route'
  | 'under_review'
  | 'postponed'
  | 'withdrawn'
export type CrmInteractionType = 'email' | 'call' | 'visit' | 'meeting' | 'other'
export type CrmOutcome = 'positive' | 'neutral' | 'negative'
export type CrmRoute = 'cold' | 'warm_enquiry' | 'previous_contact' | 'referral' | 'trust' | 'former_school'

export interface CrmContact {
  id: string
  school_name: string
  contact_name: string | null
  email: string | null
  phone: string | null
  address: string | null
  town: string | null
  area: string | null
  school_type: string | null
  urn: string | null
  status: CrmStatus
  notes: string | null
  follow_up_number: number
  last_contacted_date: string | null
  next_follow_up_date: string | null
  assigned_to: string | null
  school_id: string | null
  created_by: string
  created_at: string
  updated_at: string
  assignee?: Profile
  // Stage 1 — Target
  route: CrmRoute | null
  decision_maker_role: string | null
  trust_name: string | null
  // Stage 4 — Demand check
  day_offered: string | null
  hall_free_time: string | null
  hall_other_uses: string | null
  year_groups: string | null
  term_block_dates: string | null
  loi_permission: boolean | null
  loi_sent_date: string | null
  loi_closing_date: string | null
  interest_count: number | null
  viability_figure: number | null
  hire_charge: number | null
  // Stage 5 — Agreement and audit
  risk_assessment_date: string | null
  risk_assessment_by: string | null
  risk_assessment_done: boolean
  pack_sent: boolean
  agreement_confirmed_date: string | null
  // Side status "Not now"
  return_date: string | null
}

export interface CrmInteraction {
  id: string
  contact_id: string
  staff_id: string
  type: CrmInteractionType
  date: string
  notes: string
  follow_up_date: string | null
  outcome: CrmOutcome | null
  created_at: string
  staff?: Profile
}

export interface ImpactReport {
  id: string
  school_id: string
  term_name: string
  sport: string | null
  file_path: string
  file_name: string
  generated_at: string | null
  uploaded_by: string | null
  created_at: string
}

export interface SchoolDocument {
  id: string
  school_id: string | null  // null = shared with all schools
  title: string
  category: string
  file_path: string
  file_name: string
  file_size: number | null
  version: string | null
  uploaded_by: string | null
  created_at: string
}

export interface ClubTerm {
  id: string
  school_id: string
  term_name: string
  start_date: string
  end_date: string
  num_sessions: number
  price_pence: number
  capacity: number
  priority_booking_opens: string | null
  open_booking_opens: string | null
  is_active: boolean
  notes: string | null
  excluded_dates?: string[] | null
  created_at: string
  school?: School
}

export interface ParentChild {
  id: string
  parent_id: string
  full_name: string
  date_of_birth: string | null
  year_group: string | null
  class_name: string | null
  additional_needs: string | null
  parent_name: string | null
  parent_relationship: string | null
  parent_phone: string | null
  address_line1: string | null
  address_city: string | null
  address_postcode: string | null
  emergency_contact_name: string | null
  emergency_contact_relationship: string | null
  emergency_contact_phone: string | null
  secondary_emergency_name: string | null
  secondary_emergency_phone: string | null
  secondary_emergency_email: string | null
  collection_person: string | null
  walk_home_alone: boolean | null
  photo_consent: boolean | null
  created_at: string
}

export interface ParentBooking {
  id: string
  parent_id: string
  school_id: string
  club_term_id: string | null
  parent_child_id: string | null
  child_name: string
  child_dob: string | null
  child_year_group: string | null
  child_class: string | null
  child_additional_needs: string | null
  sport: string | null
  notes: string | null
  stripe_session_id: string | null
  stripe_payment_intent: string | null
  amount_pence: number | null
  status: 'pending_payment' | 'confirmed' | 'cancelled' | 'refunded'
  medically_fit: boolean | null
  first_aid_permission: boolean | null
  fees_acknowledged: boolean | null
  policy_agreed: boolean | null
  signature_name: string | null
  signed_at: string | null
  created_at: string
  updated_at: string
  school?: School
  club_term?: ClubTerm
}

export type IncidentType = 'accident' | 'incident' | 'near_miss' | 'allergic_reaction'
export type IncidentStatus = 'draft' | 'submitted' | 'reviewed' | 'closed'

export const INCIDENT_TYPE_LABELS: Record<IncidentType, string> = {
  accident: 'Accident',
  incident: 'Incident',
  near_miss: 'Near Miss',
  allergic_reaction: 'Allergic Reaction / Anaphylaxis',
}

export interface IncidentReport {
  id: string
  created_at: string
  updated_at: string
  reported_by: string
  school_id: string | null
  incident_type: IncidentType
  incident_date: string
  incident_time: string | null
  incident_location: string | null
  persons_involved: string
  description: string
  injuries: string | null
  first_aid_given: boolean
  first_aid_details: string | null
  first_aid_given_by: string | null
  parent_notified: boolean
  parent_notified_details: string | null
  witnesses: string | null
  immediate_action: string | null
  status: IncidentStatus
  reviewed_by: string | null
  reviewed_at: string | null
  further_action_required: boolean
  further_action_notes: string | null
  reporter?: Profile
  school?: School
  reviewer?: Profile
}

export interface LessonPlan {
  id: string
  semester: string
  week_number: number
  title: string
  objectives: string | null
  warm_up: string | null
  activities: string[]
  cool_down: string | null
  coaching_points: string | null
  equipment_needed: string | null
  resource_url: string | null
  is_published: boolean
  created_at: string
}

export interface AcademicSemester {
  id: string
  academic_year: string
  semester_number: number
  label: string | null
  start_date: string | null
  end_date: string | null
  is_current: boolean
  is_archived: boolean
  archived_at: string | null
  created_at: string
}

export interface ClassChild {
  id: string
  first_name: string
  last_name: string
  school_id: string
  academic_year: string
  semester_number: number
  added_by: string
  created_at: string
  added_by_profile?: { id: string; full_name: string }
}

export interface SessionFeedback {
  id: string
  semester_number: number
  week_number: number
  academic_year: string
  school_id: string
  coach_id: string
  feedback_type: 'lead' | 'coach'
  // Lead coach weekly report fields
  days_worked: string[]
  session_dates: string[]
  skills_covered: string[]
  award_sign_offs: string | null
  // Common note fields
  overall_notes: string | null
  highlights: string | null
  challenges: string | null
  photos: string[]
  submitted_at: string
  // Relations
  school?: School
  coach?: Profile
}

export interface HolidayCamp {
  id: string
  title: string
  camp_type: string
  venue_name: string
  city: string | null
  region: string | null
  emoji: string | null
  start_date: string
  end_date: string
  session_start_time: string | null
  session_end_time: string | null
  price_pence: number
  capacity: number
  is_full: boolean
  booking_url: string | null
  is_published: boolean
  age_range: string | null
  notes: string | null
  display_order: number
  created_at: string
}

export interface SchoolInfoForm {
  id: string
  school_id: string
  submitted_by: string | null
  submitted_at: string
  headteacher_name: string | null
  contact_name: string | null
  contact_title: string | null
  contact_email: string | null
  contact_phone: string | null
  school_address: string | null
  school_type_desc: string | null
  number_on_roll: string | null
  space_types: string | null
  space_size: string | null
  floor_surface: string | null
  max_pupils_space: string | null
  obstructions: string | null
  available_days: string | null
  school_finish_time: string | null
  pickup_time: string | null
  has_lockup_contact: boolean | null
  lockup_contact: string | null
  toilets_accessible: boolean | null
  storage_available: boolean | null
  has_existing_equipment: boolean | null
  existing_equipment: string | null
  dsl_name: string | null
  dsl_contact: string | null
  backup_contact: string | null
  visitor_signin: string | null
  year_groups: string | null
  num_clubs: string | null
  additional_info: string | null
  created_at: string
}

// ─── Lead Coach Termly Review ───────────────────────────────────────────────

export type LeadCoachReviewStatus = 'draft' | 'submitted'

export interface LeadCoachReview {
  id: string
  coach_id: string
  academic_year: string
  semester_number: number
  status: LeadCoachReviewStatus
  section_experience: Record<string, unknown>
  section_team: Record<string, unknown>
  section_development: Record<string, unknown>
  section_curriculum: Record<string, unknown>
  section_safety: Record<string, unknown>
  section_relationships: Record<string, unknown>
  section_management: Record<string, unknown>
  section_app: Record<string, unknown>
  section_retention: Record<string, unknown>
  section_development2: Record<string, unknown>
  section_feedback: Record<string, unknown>
  flag_safety_concern: boolean
  flag_low_confidence: boolean
  flag_considering_leaving: boolean
  flag_wants_meeting: boolean
  submitted_at: string | null
  created_at: string
  updated_at: string
  coach?: Pick<Profile, 'id' | 'full_name' | 'area'>
}

export interface LeadCoachReviewSchool {
  id: string
  review_id: string
  school_id: string
  answers: Record<string, unknown>
  created_at: string
  school?: Pick<School, 'id' | 'name' | 'area'>
}

export type LeadCoachReviewActionStatus = 'open' | 'in_progress' | 'done'

export interface LeadCoachReviewAction {
  id: string
  review_id: string | null
  concern: string
  agreed_action: string | null
  responsible_id: string | null
  responsible_text: string | null
  target_date: string | null
  follow_up_date: string | null
  status: LeadCoachReviewActionStatus
  confidential_notes: string | null
  created_by: string | null
  created_at: string
  updated_at: string
  responsible?: Pick<Profile, 'id' | 'full_name'>
}

export type ReferenceCheckStatus = 'pending' | 'completed'

export interface ReferenceCheck {
  id: string
  staff_id: string
  token: string
  referee_name: string
  referee_relationship: string | null
  referee_email: string | null
  referee_phone: string | null
  status: ReferenceCheckStatus
  answers: Record<string, unknown>
  created_by: string | null
  created_at: string
  completed_at: string | null
}
