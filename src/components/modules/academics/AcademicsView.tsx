import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Course, Assessment } from '../../../types';
import {
  GraduationCap,
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  User,
  Plus,
  Award,
  CheckCircle2,
  AlertCircle,
  FileText
} from 'lucide-react';
import { Badge } from '../../common/Badge';
import { ProgressBar } from '../../common/ProgressBar';

export const AcademicsView: React.FC = () => {
  const { courses, assessments, openQuickAdd, setActiveTab } = useApp();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(courses[0] || null);
  const [activeTab, setActiveSubTab] = useState<'courses' | 'assignments' | 'exams'>('courses');

  const pendingExams = assessments.filter(a => a.type.includes('exam') && a.status === 'pending');
  const pendingAssignments = assessments.filter(a => a.type === 'assignment' && a.status === 'pending');

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-400" />
            Academic Courses & Syllabus Hub
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage course curriculum, lecture schedules, upcoming examinations, and lab deliverables
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Subtabs */}
          <div className="p-1 rounded-xl bg-slate-900 border border-slate-800 flex items-center">
            {(['courses', 'assignments', 'exams'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={() => openQuickAdd('assignment')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add Assessment</span>
          </button>
        </div>
      </div>

      {/* Primary Content by Subtab */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Courses Cards Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {courses.map((course) => {
                const isSelected = selectedCourse?.id === course.id;
                const courseAssessments = assessments.filter(a => a.courseId === course.id);
                const pendingCount = courseAssessments.filter(a => a.status === 'pending').length;

                return (
                  <div
                    key={course.id}
                    onClick={() => setSelectedCourse(course)}
                    className={`glass-card rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-950/20 shadow-glow'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="px-2.5 py-1 rounded-md text-xs font-mono font-bold border"
                          style={{
                            backgroundColor: `${course.color}25`,
                            borderColor: `${course.color}50`,
                            color: '#fff'
                          }}
                        >
                          {course.code}
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{course.credits} Credits</span>
                      </div>

                      <h3 className="text-base font-bold text-white mb-1 leading-tight">{course.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        <span>{course.instructor}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                      <span>{course.room || 'Campus'}</span>
                      {pendingCount > 0 && (
                        <span className="text-rose-400 font-semibold">{pendingCount} pending task{pendingCount > 1 ? 's' : ''}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Course Deep-Dive Panel */}
          {selectedCourse && (
            <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-slate-800/80 space-y-5">
              <div className="flex items-start justify-between">
                <div>
                  <span
                    className="text-xs font-mono font-bold px-2 py-0.5 rounded-md border text-white"
                    style={{ backgroundColor: `${selectedCourse.color}30`, borderColor: `${selectedCourse.color}60` }}
                  >
                    {selectedCourse.code}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1.5">{selectedCourse.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{selectedCourse.instructor} • {selectedCourse.credits} Credits</p>
                </div>

                <button
                  onClick={() => setActiveTab('grades')}
                  className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 text-xs font-bold transition-colors"
                >
                  Grade Simulator
                </button>
              </div>

              {/* Syllabus / Notes */}
              {selectedCourse.notes && (
                <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800">
                  <span className="text-xs font-bold text-slate-300 block mb-1">Course Scope & Syllabus</span>
                  <p className="text-xs text-slate-400 leading-relaxed">{selectedCourse.notes}</p>
                </div>
              )}

              {/* Class Timetable Schedule */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5">
                  Weekly Class Slots
                </h4>
                <div className="space-y-2">
                  {selectedCourse.schedule.map((slot, i) => {
                    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                    return (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-white">{dayNames[slot.dayOfWeek]}</span>
                        <div className="flex items-center gap-3 text-slate-400 font-mono">
                          <span>{slot.startTime} - {slot.endTime}</span>
                          <span className="text-indigo-300">({slot.type?.toUpperCase() || 'LECTURE'})</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Course Grading Weight Breakdown */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2.5">
                  Grading Weight Scheme
                </h4>
                <div className="space-y-2">
                  {selectedCourse.gradingComponents.map((comp) => (
                    <div key={comp.id} className="text-xs space-y-1">
                      <div className="flex items-center justify-between text-slate-300">
                        <span>{comp.name}</span>
                        <span className="font-mono text-slate-400">
                          {comp.scoreObtained !== undefined ? `${comp.scoreObtained}/${comp.maxScore} (${comp.weightagePercent}%)` : `Weight: ${comp.weightagePercent}%`}
                        </span>
                      </div>
                      <ProgressBar
                        value={comp.scoreObtained || 0}
                        max={comp.maxScore}
                        color="indigo"
                        size="sm"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ASSIGNMENTS SUBTAB */}
      {activeTab === 'assignments' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight mb-2">
            Assignments & Lab Deliverables
          </h3>
          <div className="space-y-3">
            {assessments.filter(a => a.type === 'assignment' || a.type === 'project' || a.type === 'lab').map((item) => {
              const course = courses.find(c => c.id === item.courseId);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: course?.color || '#ec4899' }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white">{item.title}</h4>
                        <Badge variant="purple" size="sm">{item.type.toUpperCase()}</Badge>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{course?.name} • Due {item.dueDate} at {item.dueTime || '23:59'}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-white block">Weight: {item.weightagePercent}%</span>
                    <span className="text-[11px] font-mono text-indigo-300">Max Marks: {item.maxScore}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* EXAMS SUBTAB */}
      {activeTab === 'exams' && (
        <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight mb-2">
            Upcoming Midterms & Final Examinations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assessments.filter(a => a.type.includes('exam') || a.type === 'quiz').map((exam) => {
              const course = courses.find(c => c.id === exam.courseId);
              return (
                <div
                  key={exam.id}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="px-2 py-0.5 rounded-md text-xs font-mono font-bold text-white"
                        style={{ backgroundColor: `${course?.color || '#f59e0b'}30` }}
                      >
                        {course?.code || 'EXAM'}
                      </span>
                      <Badge variant="amber" size="sm">Weight: {exam.weightagePercent}%</Badge>
                    </div>

                    <h4 className="text-base font-bold text-white">{exam.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{exam.syllabusNotes || 'Full course modules.'}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{exam.dueDate} at {exam.dueTime || '10:00'}</span>
                    </div>
                    {exam.venue && (
                      <div className="flex items-center gap-1 text-slate-300">
                        <MapPin className="w-3 h-3 text-indigo-400" />
                        <span>{exam.venue}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
