/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveTab, Student, Teacher, GradeRecord, AttendanceRecord, TimetableSlot, MinistryCircular } from './types';
import { 
  initialStudents, 
  initialTeachers, 
  initialGrades, 
  initialAttendance, 
  initialTimetable, 
  initialCirculars 
} from './data/initialData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { StudentAffairs } from './components/StudentAffairs';
import { ClassroomParticipationModule } from './components/ClassroomParticipationModule';
import { StudentCounselingModule } from './components/StudentCounselingModule';
import { CareerCounselingModule } from './components/CareerCounselingModule';
import { FeeCollectionModule } from './components/FeeCollectionModule';
import { StaffAffairs } from './components/StaffAffairs';
import { TeacherAffairsPrintingModule } from './components/TeacherAffairsPrintingModule';
import { TeacherSchedulePrintModule } from './components/TeacherSchedulePrintModule';
import { StaffSubstitutionsModule } from './components/StaffSubstitutionsModule';
import { StaffEvaluationModule } from './components/StaffEvaluationModule';
import { Evaluation360Module } from './components/Evaluation360Module';
import { WeeklyTimetableModule } from './components/WeeklyTimetableModule';
import { DailySupervisionModule } from './components/DailySupervisionModule';
import { MasterGradingSheet } from './components/MasterGradingSheet';
import { StudentAttendanceModule } from './components/StudentAttendanceModule';
import { AdvancedKpisModule } from './components/AdvancedKpisModule';
import { AiDecisionAdvisorModule } from './components/AiDecisionAdvisorModule';
import { QaAccreditationModule } from './components/QaAccreditationModule';
import { MinistrySyncModule } from './components/MinistrySyncModule';
import { OfficialCertificateModule } from './components/OfficialCertificateModule';
import { OfficialRegisterModule } from './components/OfficialRegisterModule';
import { OfficialArchiveModule } from './components/OfficialArchiveModule';
import { DigitalSignatureModule } from './components/DigitalSignatureModule';
import { SmsBillingModule } from './components/SmsBillingModule';
import { SmartAlertsModule } from './components/SmartAlertsModule';
import { DigitalLibraryModule } from './components/DigitalLibraryModule';
import { SchoolAssetsModule } from './components/SchoolAssetsModule';
import { ArchitectureReviewModal } from './components/ArchitectureReviewModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // State
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [grades, setGrades] = useState<GradeRecord[]>(initialGrades);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
  const [timetable] = useState<TimetableSlot[]>(initialTimetable);
  const [circulars] = useState<MinistryCircular[]>(initialCirculars);

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden text-right font-sans" dir="rtl">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          activeTab={activeTab} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto bg-slate-50">
          {activeTab === 'dashboard' && (
            <Dashboard 
              students={students}
              teachers={teachers}
              grades={grades}
              attendance={attendance}
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === 'students' && (
            <StudentAffairs 
              students={students}
              setStudents={setStudents}
              searchTerm={searchTerm}
            />
          )}

          {activeTab === 'participation' && (
            <ClassroomParticipationModule 
              students={students}
              setStudents={setStudents}
              searchTerm={searchTerm}
            />
          )}

          {activeTab === 'counseling' && (
            <StudentCounselingModule students={students} />
          )}

          {activeTab === 'career' && (
            <CareerCounselingModule students={students} />
          )}

          {activeTab === 'fees' && (
            <FeeCollectionModule students={students} />
          )}

          {activeTab === 'staff' && (
            <StaffAffairs 
              teachers={teachers}
              setTeachers={setTeachers}
              searchTerm={searchTerm}
            />
          )}

          {activeTab === 'staff-print' && (
            <TeacherAffairsPrintingModule teachers={teachers} />
          )}

          {activeTab === 'schedule-print' && (
            <TeacherSchedulePrintModule teachers={teachers} timetable={timetable} />
          )}

          {activeTab === 'substitutions' && (
            <StaffSubstitutionsModule teachers={teachers} />
          )}

          {activeTab === 'evaluation' && (
            <StaffEvaluationModule teachers={teachers} />
          )}

          {activeTab === 'evaluation-360' && (
            <Evaluation360Module teachers={teachers} />
          )}

          {activeTab === 'timetable' && (
            <WeeklyTimetableModule timetable={timetable} />
          )}

          {activeTab === 'supervision' && (
            <DailySupervisionModule />
          )}

          {activeTab === 'grading' && (
            <MasterGradingSheet 
              grades={grades}
              setGrades={setGrades}
              students={students}
            />
          )}

          {activeTab === 'attendance' && (
            <StudentAttendanceModule 
              attendance={attendance}
              setAttendance={setAttendance}
              students={students}
            />
          )}

          {activeTab === 'kpis' && (
            <AdvancedKpisModule />
          )}

          {activeTab === 'ai-advisor' && (
            <AiDecisionAdvisorModule />
          )}

          {activeTab === 'qa-accreditation' && (
            <QaAccreditationModule />
          )}

          {activeTab === 'ministry' && (
            <MinistrySyncModule circulars={circulars} />
          )}

          {activeTab === 'official-certificate' && (
            <OfficialCertificateModule students={students} />
          )}

          {activeTab === 'official-register' && (
            <OfficialRegisterModule students={students} />
          )}

          {activeTab === 'archive' && (
            <OfficialArchiveModule />
          )}

          {activeTab === 'digital-signature' && (
            <DigitalSignatureModule />
          )}

          {activeTab === 'sms-billing' && (
            <SmsBillingModule />
          )}

          {activeTab === 'smart-alerts' && (
            <SmartAlertsModule />
          )}

          {activeTab === 'digital-library' && (
            <DigitalLibraryModule />
          )}

          {activeTab === 'assets' && (
            <SchoolAssetsModule />
          )}

          {activeTab === 'architecture' && (
            <ArchitectureReviewModal />
          )}
        </main>
      </div>
    </div>
  );
}
