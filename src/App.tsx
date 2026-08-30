/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Sidebar, NavView } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { CoursePlayer } from './components/CoursePlayer';
import { AITutor } from './components/AITutor';
import { InteractiveLab } from './components/InteractiveLab';
import { QuizArena } from './components/QuizArena';
import { KnowledgeMap } from './components/KnowledgeMap';
import { CertificateModal } from './components/CertificateModal';
import { INITIAL_COURSES, INITIAL_USER_STATS } from './data/courses';
import { Course } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<NavView>('dashboard');
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<Course>(INITIAL_COURSES[0]);
  const [userStats, setUserStats] = useState(INITIAL_USER_STATS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCertificateModalOpen, setIsCertificateModalOpen] = useState(false);
  const [tutorInitialContext, setTutorInitialContext] = useState<string>('');

  // Filter courses by search
  const filteredCourses = useMemo(() => {
    if (!searchQuery.trim()) return courses;
    const q = searchQuery.toLowerCase();
    return courses.filter(
      c => c.title.toLowerCase().includes(q) ||
           c.subtitle.toLowerCase().includes(q) ||
           c.description.toLowerCase().includes(q) ||
           c.category.toLowerCase().includes(q)
    );
  }, [courses, searchQuery]);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setCurrentView('courses');
  };

  const handleAskTutorWithContext = (context: string) => {
    setTutorInitialContext(context);
    setCurrentView('tutor');
  };

  return (
    <div className="flex h-screen w-full bg-[#F8F7F2] text-[#2C2C2C] font-sans overflow-hidden">
      {/* Natural Tones Navigation Sidebar */}
      <Sidebar
        currentView={currentView}
        onSelectView={setCurrentView}
        userStats={userStats}
        activeCourseProgress={selectedCourse.progress}
        onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header
          userStats={userStats}
          onSearch={setSearchQuery}
          onOpenTutor={() => setCurrentView('tutor')}
        />

        <main className="flex-1 overflow-hidden flex flex-col bg-[#F8F7F2]">
          {currentView === 'dashboard' && (
            <Dashboard
              courses={filteredCourses}
              userStats={userStats}
              onSelectCourse={handleSelectCourse}
              onNavigate={setCurrentView}
            />
          )}

          {currentView === 'courses' && (
            <CoursePlayer
              course={selectedCourse}
              allCourses={courses}
              onSelectCourse={setSelectedCourse}
              onBackToDashboard={() => setCurrentView('dashboard')}
              onOpenCertificateModal={() => setIsCertificateModalOpen(true)}
              onAskTutorWithContext={handleAskTutorWithContext}
            />
          )}

          {currentView === 'tutor' && (
            <AITutor
              initialContext={tutorInitialContext}
              onClearContext={() => setTutorInitialContext('')}
            />
          )}

          {currentView === 'lab' && (
            <InteractiveLab />
          )}

          {currentView === 'quiz' && (
            <QuizArena />
          )}

          {currentView === 'knowledge' && (
            <KnowledgeMap
              onSelectTopic={(topic) => handleAskTutorWithContext(`[AI 지식 맵 토픽: ${topic}]\n이 개념의 기본 원리와 실무 응용 방법에 대해 알려주세요.`)}
            />
          )}
        </main>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateModalOpen}
        onClose={() => setIsCertificateModalOpen(false)}
        userStats={userStats}
      />
    </div>
  );
}
