import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

import { PortalHomePage } from './pages/portal/PortalHomePage'
import { PortalClubsPage } from './pages/portal/PortalClubsPage'
import { PortalClubDetailPage } from './pages/portal/PortalClubDetailPage'
import { PortalSportsPage } from './pages/portal/PortalSportsPage'
import { PortalAffiliationsPage } from './pages/portal/PortalAffiliationsPage'
import { PortalAboutPage } from './pages/portal/PortalAboutPage'
import { PortalLoginPage } from './pages/portal/PortalLoginPage'
import { PortalForSchoolsPage } from './pages/portal/PortalForSchoolsPage'
import { PortalClassesPage } from './pages/portal/PortalClassesPage'
import { PortalSummerCampsPage } from './pages/portal/PortalSummerCampsPage'
import { SchoolRosterPage } from './pages/school/SchoolRosterPage'

import { LoginPage } from './pages/auth/LoginPage'
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage'
import { DashboardPage } from './pages/dashboard/DashboardPage'
import { ContactMessagesPage } from './pages/messages/ContactMessagesPage'
import { PhoneMessagesPage } from './pages/admin/PhoneMessagesPage'
import { ClockInPage } from './pages/clockin/ClockInPage'
import { TimesheetsPage } from './pages/clockin/TimesheetsPage'
import { AwardsPage } from './pages/awards/AwardsPage'
import { ChildSkillsPage } from './pages/awards/ChildSkillsPage'
import { AdminPage } from './pages/admin/AdminPage'
import { SchoolsAdminPage } from './pages/admin/SchoolsAdminPage'
import { RegistersPage } from './pages/registers/RegistersPage'
import { NewRegisterPage } from './pages/registers/NewRegisterPage'
import { ViewRegisterPage } from './pages/registers/ViewRegisterPage'
import { ImportRegisterPage } from './pages/registers/ImportRegisterPage'
import { StaffAdminPage } from './pages/admin/StaffAdminPage'
import { DBSCompliancePage } from './pages/admin/DBSCompliancePage'
import { LeadCoachReviewPage } from './pages/reviews/LeadCoachReviewPage'
import { MyReviewsPage } from './pages/reviews/MyReviewsPage'
import { MyReviewDetailPage } from './pages/reviews/MyReviewDetailPage'
import { LeadCoachReviewsAdminPage } from './pages/reviews/LeadCoachReviewsAdminPage'
import { LeadCoachReviewAdminDetailPage } from './pages/reviews/LeadCoachReviewAdminDetailPage'
import { ReferenceCheckPublicPage } from './pages/reference/ReferenceCheckPublicPage'
import { ChildrenAdminPage } from './pages/admin/ChildrenAdminPage'
import { AreaSchoolsPage } from './pages/admin/AreaSchoolsPage'
import { AnnouncementsAdminPage } from './pages/admin/AnnouncementsAdminPage'
import { ChangePasswordPage } from './pages/profile/ChangePasswordPage'
import { CoachProfilePage } from './pages/profile/CoachProfilePage'
import { DocumentsPage } from './pages/documents/DocumentsPage'
import { AnnouncementsPage } from './pages/announcements/AnnouncementsPage'
import { GuidePage } from './pages/help/GuidePage'
import { HandbookPage } from './pages/handbook/HandbookPage'
import { CrmPage } from './pages/crm/CrmPage'
import { CrmContactPage } from './pages/crm/CrmContactPage'
import { ExpensesPage } from './pages/expenses/ExpensesPage'
import { ExpensesAdminPage } from './pages/expenses/ExpensesAdminPage'
import { PayrollPage } from './pages/admin/PayrollPage'
import { SchoolInvoicesPage } from './pages/admin/SchoolInvoicesPage'
import { PupilPremiumInvoicesPage } from './pages/admin/PupilPremiumInvoicesPage'
import { PayslipsAdminPage } from './pages/admin/PayslipsAdminPage'
import { MyPayslipsPage } from './pages/clockin/MyPayslipsPage'
import { MyAvailabilityPage } from './pages/myarea/MyAvailabilityPage'
import { StaffAvailabilityPage } from './pages/admin/StaffAvailabilityPage'
import { CoachPoolPage } from './pages/coachpool/CoachPoolPage'
import { SessionsPage } from './pages/sessions/SessionsPage'
import { AbsencesPage } from './pages/absences/AbsencesPage'
import { MyAreaPage } from './pages/myarea/MyAreaPage'
import { MyTimesheetPage } from './pages/clockin/MyTimesheetPage'
import { SchoolPortalPage } from './pages/school/SchoolPortalPage'
import { SchoolRegisterPage } from './pages/school/SchoolRegisterPage'
import { SchoolClubInfoPage } from './pages/school/SchoolClubInfoPage'
import { SchoolSafeguardingPage } from './pages/school/SchoolSafeguardingPage'
import { SchoolImpactReportsPage } from './pages/school/SchoolImpactReportsPage'
import { SchoolDocumentsPage } from './pages/school/SchoolDocumentsPage'
import { SchoolInfoFormPage } from './pages/school/SchoolInfoFormPage'
import { SchoolPoliciesPage } from './pages/school/SchoolPoliciesPage'
import { SchoolPortalAdminPage } from './pages/admin/SchoolPortalAdminPage'
import { IncidentReportFormPage } from './pages/incidents/IncidentReportFormPage'
import { IncidentReportsPage } from './pages/incidents/IncidentReportsPage'
import { IncidentReportDetailPage } from './pages/incidents/IncidentReportDetailPage'
import { PortalCommunityPage } from './pages/portal/PortalCommunityPage'
import { PortalContactPage } from './pages/portal/PortalContactPage'
import { PortalCareersPage } from './pages/portal/PortalCareersPage'
import { PortalCareerDetailPage } from './pages/portal/PortalCareerDetailPage'
import { PortalCareerApplyPage } from './pages/portal/PortalCareerApplyPage'
import { PortalCoachPoolJoinPage } from './pages/portal/PortalCoachPoolJoinPage'
import { PortalBlogPage } from './pages/portal/PortalBlogPage'
import { PortalBlogPostPage } from './pages/portal/PortalBlogPostPage'
import { PortalNewsletterPage } from './pages/portal/PortalNewsletterPage'
import { BlogAdminPage } from './pages/admin/BlogAdminPage'
import { BlogPostEditorPage } from './pages/admin/BlogPostEditorPage'
import { NewsletterAdminPage } from './pages/admin/NewsletterAdminPage'
import { AdBannersAdminPage } from './pages/admin/AdBannersAdminPage'
import { JobAdvertsAdminPage } from './pages/admin/JobAdvertsAdminPage'
import { JobApplicationsAdminPage } from './pages/admin/JobApplicationsAdminPage'
import { HolidayCampsAdminPage } from './pages/admin/HolidayCampsAdminPage'
import { DataExportsPage } from './pages/admin/DataExportsPage'
import { SchoolHealthScorePage } from './pages/admin/SchoolHealthScorePage'
import { LessonsLearnedPage } from './pages/admin/LessonsLearnedPage'
import { FeedbackAnalyticsPage } from './pages/admin/FeedbackAnalyticsPage'
import { OnboardingAdminPage } from './pages/admin/OnboardingAdminPage'
import { OnboardingContentPage } from './pages/admin/OnboardingContentPage'
import { ContactExportPage } from './pages/admin/ContactExportPage'
import { OrgContactsAdminPage } from './pages/admin/OrgContactsAdminPage'
import { SchoolSharedDocsAdminPage } from './pages/admin/SchoolSharedDocsAdminPage'
import { SchoolContactsPage } from './pages/school/SchoolContactsPage'
import { SchoolCoachesPage } from './pages/school/SchoolCoachesPage'
import { SchoolReenrolmentPage } from './pages/school/SchoolReenrolmentPage'
import { CoachOnboardingPage } from './pages/onboarding/CoachOnboardingPage'
import { OnboardingDashboardPage } from './pages/onboarding/OnboardingDashboardPage'
import { OnboardingStagePage } from './pages/onboarding/OnboardingStagePage'
import { OnboardingTaskPage } from './pages/onboarding/OnboardingTaskPage'
import { LessonPlansPage } from './pages/lessonplans/LessonPlansPage'
import { LessonPlanDetailPage } from './pages/lessonplans/LessonPlanDetailPage'
import { WeeklyReportsPage } from './pages/lessonplans/WeeklyReportsPage'
import { LessonPlansAdminPage } from './pages/admin/LessonPlansAdminPage'
import { AreaLeadWeeklyReportPage } from './pages/reports/AreaLeadWeeklyReportPage'
import { AreaLeadReportsViewPage } from './pages/reports/AreaLeadReportsViewPage'
import { UKAGLibraryPage } from './pages/ukag/UKAGLibraryPage'
import { UKAGLevelPage } from './pages/ukag/UKAGLevelPage'
import { LeadershipCoursePage } from './pages/course/LeadershipCoursePage'
import { CourseModulePage } from './pages/course/CourseModulePage'
import { ApparatusCpdHubPage } from './pages/course/ApparatusCpdHubPage'
import { ApparatusCourseDetailPage } from './pages/course/ApparatusCourseDetailPage'
import { AreaLeadCoursePage } from './pages/course/AreaLeadCoursePage'
import { AnaphylaxisCoursePage } from './pages/course/AnaphylaxisCoursePage'
import { AnaphylaxisCertificatePage } from './pages/course/AnaphylaxisCertificatePage'
import { LeadershipCertificatePage } from './pages/course/LeadershipCertificatePage'
import { ApparatusCertificatePage } from './pages/course/ApparatusCertificatePage'
import { StaffOnboardingModal } from './components/StaffOnboardingModal'
import { PhotoPolicyModal } from './components/PhotoPolicyModal'
import { JobDescriptionModal } from './components/JobDescriptionModal'
import { StaffContractsAdminPage } from './pages/admin/StaffContractsAdminPage'
import { JobDescriptionsAdminPage } from './pages/admin/JobDescriptionsAdminPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Intercepts Supabase auth tokens that land on the root URL (e.g. recovery emails
// sent before /reset-password was added to the allowed redirect list).
function RootRedirect() {
  const hash = window.location.hash
  if (hash.includes('type=recovery') || (hash.includes('access_token') && hash.includes('recovery'))) {
    return <Navigate to={'/reset-password' + hash} replace />
  }
  const { profile, loading } = useAuth()
  if (loading) return null
  // Logged-in staff go to dashboard; everyone else sees the community home
  if (profile) return <Navigate to="/dashboard" replace />
  return <Navigate to="/home" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <StaffOnboardingModal />
        <JobDescriptionModal />
        <PhotoPolicyModal />
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/reference/:token" element={<ReferenceCheckPublicPage />} />
          {/* Community home — public landing page */}
          <Route path="/home" element={<PortalHomePage />} />
          {/* Root: intercept Supabase recovery tokens, then send guests to /home */}
          <Route path="/" element={<RootRedirect />} />

          {/* All authenticated staff */}
          <Route path="/dashboard" element={
            <ProtectedRoute><DashboardPage /></ProtectedRoute>
          } />
          <Route path="/my-area" element={
            <ProtectedRoute><MyAreaPage /></ProtectedRoute>
          } />
          <Route path="/messages" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant']}><ContactMessagesPage /></ProtectedRoute>
          } />
          <Route path="/admin/phone-messages" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'operations_assistant']}><PhoneMessagesPage /></ProtectedRoute>
          } />
          <Route path="/clock-in" element={
            <ProtectedRoute><ClockInPage /></ProtectedRoute>
          } />
          <Route path="/my-timesheet" element={
            <ProtectedRoute><MyTimesheetPage /></ProtectedRoute>
          } />
          <Route path="/awards" element={
            <ProtectedRoute><AwardsPage /></ProtectedRoute>
          } />
          <Route path="/awards/:id" element={
            <ProtectedRoute><ChildSkillsPage /></ProtectedRoute>
          } />

          {/* Director & Senior Lead */}
          <Route path="/timesheets" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'operations_assistant', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <TimesheetsPage />
            </ProtectedRoute>
          } />
          <Route path="/sessions" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <SessionsPage />
            </ProtectedRoute>
          } />
          <Route path="/registers" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <RegistersPage />
            </ProtectedRoute>
          } />
          <Route path="/registers/new" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <NewRegisterPage />
            </ProtectedRoute>
          } />
          <Route path="/registers/import" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <ImportRegisterPage />
            </ProtectedRoute>
          } />
          <Route path="/registers/:id" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach']}>
              <ViewRegisterPage />
            </ProtectedRoute>
          } />
          <Route path="/lesson-plans" element={
            <ProtectedRoute><LessonPlansPage /></ProtectedRoute>
          } />
          <Route path="/lesson-plans/week/:week" element={
            <ProtectedRoute><LessonPlanDetailPage /></ProtectedRoute>
          } />
          <Route path="/weekly-reports" element={
            <ProtectedRoute><WeeklyReportsPage /></ProtectedRoute>
          } />
          <Route path="/area-lead-report/new" element={
            <ProtectedRoute allowedRoles={['area_lead', 'director', 'operations_manager']}>
              <AreaLeadWeeklyReportPage />
            </ProtectedRoute>
          } />
          <Route path="/area-lead-reports" element={
            <ProtectedRoute allowedRoles={['area_lead', 'director', 'operations_manager']}>
              <AreaLeadReportsViewPage />
            </ProtectedRoute>
          } />
          <Route path="/ukag" element={
            <ProtectedRoute><UKAGLibraryPage /></ProtectedRoute>
          } />
          <Route path="/ukag/:level" element={
            <ProtectedRoute><UKAGLevelPage /></ProtectedRoute>
          } />
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <AdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/children" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <ChildrenAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/area-schools" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <AreaSchoolsPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/announcements" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant', 'marketing_assistant', 'media_tech']} allowFlag="can_post_announcements">
              <AnnouncementsAdminPage />
            </ProtectedRoute>
          } />

          {/* Director + Senior Lead */}
          <Route path="/admin/schools" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <SchoolsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/dbs-compliance" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <DBSCompliancePage />
            </ProtectedRoute>
          } />
          <Route path="/termly-review" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'operations_manager', 'director']}><LeadCoachReviewPage /></ProtectedRoute>
          } />
          <Route path="/termly-review/:id" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'operations_manager', 'director']}><MyReviewDetailPage /></ProtectedRoute>
          } />
          <Route path="/my-reviews" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'operations_manager', 'director']}><MyReviewsPage /></ProtectedRoute>
          } />
          <Route path="/admin/lead-coach-reviews" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <LeadCoachReviewsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/lead-coach-reviews/:id" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <LeadCoachReviewAdminDetailPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/staff" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <StaffAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/data-exports" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <DataExportsPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/school-health-scores" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant', 'outreach_worker']}>
              <SchoolHealthScorePage />
            </ProtectedRoute>
          } />

          <Route path="/admin/lessons-learned" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant', 'outreach_worker']}>
              <LessonsLearnedPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/feedback" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <FeedbackAnalyticsPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/onboarding" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant']}>
              <OnboardingAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/onboarding/content" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <OnboardingContentPage />
            </ProtectedRoute>
          } />

          <Route path="/admin/contact-export" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <ContactExportPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/org-contacts" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant']}>
              <OrgContactsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/school-shared-docs" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant']}>
              <SchoolSharedDocsAdminPage />
            </ProtectedRoute>
          } />

          {/* Staff onboarding dashboard — new system */}
          <Route path="/onboarding" element={
            <ProtectedRoute><OnboardingDashboardPage /></ProtectedRoute>
          } />
          <Route path="/onboarding/stage/:stageId" element={
            <ProtectedRoute><OnboardingStagePage /></ProtectedRoute>
          } />
          <Route path="/onboarding/stage/:stageId/task/:taskId" element={
            <ProtectedRoute><OnboardingTaskPage /></ProtectedRoute>
          } />
          {/* Legacy onboarding wizard — kept for coaches enrolled before v2 */}
          <Route path="/onboarding/legacy" element={
            <ProtectedRoute><CoachOnboardingPage /></ProtectedRoute>
          } />

          {/* Change password — all staff */}
          <Route path="/change-password" element={
            <ProtectedRoute><ChangePasswordPage /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><CoachProfilePage /></ProtectedRoute>
          } />
          <Route path="/profile/:id" element={
            <ProtectedRoute><CoachProfilePage /></ProtectedRoute>
          } />
          <Route path="/announcements" element={
            <ProtectedRoute><AnnouncementsPage /></ProtectedRoute>
          } />
          <Route path="/guide" element={
            <ProtectedRoute><GuidePage /></ProtectedRoute>
          } />
          <Route path="/handbook" element={
            <ProtectedRoute><HandbookPage /></ProtectedRoute>
          } />
          <Route path="/crm" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'outreach_worker']}>
              <CrmPage />
            </ProtectedRoute>
          } />
          <Route path="/crm/:id" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'outreach_worker']}>
              <CrmContactPage />
            </ProtectedRoute>
          } />
          <Route path="/documents" element={
            <ProtectedRoute><DocumentsPage /></ProtectedRoute>
          } />
          <Route path="/expenses" element={
            <ProtectedRoute><ExpensesPage /></ProtectedRoute>
          } />
          <Route path="/expenses/admin" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <ExpensesAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/payroll" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <PayrollPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/school-invoices" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'operations_assistant']}>
              <SchoolInvoicesPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/pupil-premium-invoices" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'operations_assistant']}>
              <PupilPremiumInvoicesPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/payslips" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager']}>
              <PayslipsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/my-payslips" element={
            <ProtectedRoute><MyPayslipsPage /></ProtectedRoute>
          } />
          <Route path="/my-availability" element={
            <ProtectedRoute><MyAvailabilityPage /></ProtectedRoute>
          } />
          <Route path="/admin/staff-availability" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'outreach_worker']}>
              <StaffAvailabilityPage />
            </ProtectedRoute>
          } />

          <Route path="/coach-pool" element={
            <ProtectedRoute><CoachPoolPage /></ProtectedRoute>
          } />
          <Route path="/absences" element={
            <ProtectedRoute><AbsencesPage /></ProtectedRoute>
          } />

          {/* School portal — school role only (enforced in ProtectedRoute) */}
          <Route path="/school-portal" element={
            <ProtectedRoute><SchoolPortalPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/register" element={
            <ProtectedRoute><SchoolRegisterPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/club" element={
            <ProtectedRoute><SchoolClubInfoPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/safeguarding" element={
            <ProtectedRoute><SchoolSafeguardingPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/reports" element={
            <ProtectedRoute><SchoolImpactReportsPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/documents" element={
            <ProtectedRoute><SchoolDocumentsPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/info" element={
            <ProtectedRoute><SchoolInfoFormPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/policies" element={
            <ProtectedRoute><SchoolPoliciesPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/contacts" element={
            <ProtectedRoute><SchoolContactsPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/coaches" element={
            <ProtectedRoute><SchoolCoachesPage /></ProtectedRoute>
          } />
          <Route path="/school-portal/reenrolment" element={
            <ProtectedRoute><SchoolReenrolmentPage /></ProtectedRoute>
          } />

          {/* Admin: school portal view */}
          <Route path="/admin/school-portal/:id" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <SchoolPortalAdminPage />
            </ProtectedRoute>
          } />

          {/* Incident reports — coaches create, area leads/directors review */}
          <Route path="/incidents" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach']}>
              <IncidentReportsPage />
            </ProtectedRoute>
          } />
          <Route path="/incidents/new" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach']}>
              <IncidentReportFormPage />
            </ProtectedRoute>
          } />
          <Route path="/incidents/:id" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach']}>
              <IncidentReportDetailPage />
            </ProtectedRoute>
          } />
          <Route path="/incidents/:id/edit" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'senior_lead_coach', 'lead_coach', 'assistant_coach']}>
              <IncidentReportFormPage />
            </ProtectedRoute>
          } />

          {/* Parent portal — public */}
          <Route path="/portal" element={<PortalHomePage />} />
          <Route path="/portal/clubs" element={<PortalClubsPage />} />
          <Route path="/portal/classes" element={<PortalClassesPage />} />
          <Route path="/portal/clubs/:id" element={<PortalClubDetailPage />} />
          <Route path="/portal/sports" element={<PortalSportsPage />} />
          <Route path="/portal/affiliations" element={<PortalAffiliationsPage />} />
          <Route path="/portal/about" element={<PortalAboutPage />} />
          <Route path="/portal/for-schools" element={<PortalForSchoolsPage />} />
          <Route path="/portal/summer-camps" element={<PortalSummerCampsPage />} />
          <Route path="/portal/login" element={<PortalLoginPage />} />

          {/* School portal — class roster */}
          <Route path="/school-portal/roster" element={
            <ProtectedRoute><SchoolRosterPage /></ProtectedRoute>
          } />

          {/* Community + recruitment — public */}
          <Route path="/portal/community" element={<PortalCommunityPage />} />
          <Route path="/portal/contact" element={<PortalContactPage />} />
          <Route path="/portal/careers" element={<PortalCareersPage />} />
          <Route path="/portal/careers/:id" element={<PortalCareerDetailPage />} />
          <Route path="/portal/careers/:id/apply" element={<PortalCareerApplyPage />} />
          <Route path="/portal/coach-pool" element={<PortalCoachPoolJoinPage />} />
          <Route path="/portal/blog" element={<PortalBlogPage />} />
          <Route path="/portal/blog/:slug" element={<PortalBlogPostPage />} />
          <Route path="/portal/newsletters" element={<PortalNewsletterPage />} />

          {/* Recruitment — admin */}
          <Route path="/admin/job-adverts" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <JobAdvertsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/job-applications" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <JobApplicationsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/lesson-plans" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'operations_assistant', 'senior_lead_coach']}>
              <LessonPlansAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/holiday-camps" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant']}>
              <HolidayCampsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/blog" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant', 'media_tech']}>
              <BlogAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/blog/new" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant', 'media_tech']}>
              <BlogPostEditorPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/blog/:id/edit" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant', 'media_tech']}>
              <BlogPostEditorPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/newsletters" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant', 'media_tech']}>
              <NewsletterAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/ad-banners" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead', 'marketing_assistant']}>
              <AdBannersAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/staff-contracts" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <StaffContractsAdminPage />
            </ProtectedRoute>
          } />
          <Route path="/admin/job-descriptions" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <JobDescriptionsAdminPage />
            </ProtectedRoute>
          } />

          {/* Anaphylaxis mandatory training */}
          <Route path="/course/anaphylaxis" element={<ProtectedRoute><AnaphylaxisCoursePage /></ProtectedRoute>} />
          <Route path="/course/anaphylaxis/certificate" element={<ProtectedRoute><AnaphylaxisCertificatePage /></ProtectedRoute>} />
          <Route path="/course/anaphylaxis/certificate/:userId" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}><AnaphylaxisCertificatePage /></ProtectedRoute>
          } />
          <Route path="/course/anaphylaxis/:moduleId" element={<ProtectedRoute><CourseModulePage /></ProtectedRoute>} />

          {/* Leadership course — lead coaches and above only */}
          <Route path="/course/leadership" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'director', 'operations_manager']}>
              <LeadershipCoursePage />
            </ProtectedRoute>
          } />
          <Route path="/course/leadership/certificate" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'director', 'operations_manager']}>
              <LeadershipCertificatePage />
            </ProtectedRoute>
          } />
          <Route path="/course/leadership/certificate/:userId" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}>
              <LeadershipCertificatePage />
            </ProtectedRoute>
          } />
          <Route path="/course/leadership/:moduleId" element={
            <ProtectedRoute allowedRoles={['lead_coach', 'senior_lead_coach', 'area_lead', 'director', 'operations_manager']}>
              <CourseModulePage />
            </ProtectedRoute>
          } />

          {/* Apparatus CPD courses */}
          <Route path="/course/apparatus" element={<ProtectedRoute><ApparatusCpdHubPage /></ProtectedRoute>} />
          <Route path="/course/apparatus/:courseSlug" element={<ProtectedRoute><ApparatusCourseDetailPage /></ProtectedRoute>} />
          <Route path="/course/apparatus/:courseSlug/certificate" element={<ProtectedRoute><ApparatusCertificatePage /></ProtectedRoute>} />
          <Route path="/course/apparatus/:courseSlug/certificate/:userId" element={
            <ProtectedRoute allowedRoles={['director', 'operations_manager', 'area_lead']}><ApparatusCertificatePage /></ProtectedRoute>
          } />
          <Route path="/course/apparatus/:courseSlug/:moduleId" element={<ProtectedRoute><CourseModulePage /></ProtectedRoute>} />
          <Route path="/course/area-lead" element={<ProtectedRoute><AreaLeadCoursePage /></ProtectedRoute>} />
          <Route path="/course/area-lead/:moduleId" element={<ProtectedRoute><CourseModulePage /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
