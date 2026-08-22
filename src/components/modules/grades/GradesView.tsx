import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { Course } from '../../../types';
import { Award, Target, Calculator, TrendingUp, Sparkles, HelpCircle } from 'lucide-react';
import { ProgressBar } from '../../common/ProgressBar';

export const GradesView: React.FC = () => {
  const { courses, profile, setIsAIDrawerOpen } = useApp();

  const [targetGradeCourseId, setTargetGradeCourseId] = useState<string>(courses[0]?.id || '');
  const [targetDesiredPercent, setTargetDesiredPercent] = useState<number>(85); // 85% for Grade A

  const selectedCourse = courses.find(c => c.id === targetGradeCourseId) || courses[0];

  // Calculate weighted current performance for each course
  const coursePerformanceList = courses.map((course) => {
    let completedWeight = 0;
    let earnedWeight = 0;

    course.gradingComponents.forEach((comp) => {
      if (comp.scoreObtained !== undefined) {
        completedWeight += comp.weightagePercent;
        const normalized = comp.scoreObtained / comp.maxScore;
        earnedWeight += normalized * comp.weightagePercent;
      }
    });

    const currentPercentage = completedWeight > 0 ? Math.round((earnedWeight / completedWeight) * 100) : 0;

    return {
      course,
      completedWeight,
      earnedWeight,
      currentPercentage,
    };
  });

  // Calculate Final Exam Score Needed Simulator
  const calculateFinalNeeded = () => {
    if (!selectedCourse) return null;

    let earnedSoFar = 0;
    let remainingWeight = 0;

    selectedCourse.gradingComponents.forEach((comp) => {
      if (comp.scoreObtained !== undefined) {
        earnedSoFar += (comp.scoreObtained / comp.maxScore) * comp.weightagePercent;
      } else {
        remainingWeight += comp.weightagePercent;
      }
    });

    if (remainingWeight === 0) {
      return { status: 'completed', scoreNeededPercent: 0, rawScoreNeeded: 0 };
    }

    const neededFromRemaining = targetDesiredPercent - earnedSoFar;
    const requiredPercentageOnFinal = (neededFromRemaining / remainingWeight) * 100;

    // Assuming remaining final component has maxScore (e.g. 100)
    const finalComp = selectedCourse.gradingComponents.find(c => c.scoreObtained === undefined);
    const maxScore = finalComp?.maxScore || 100;
    const rawScore = (requiredPercentageOnFinal / 100) * maxScore;

    return {
      status: 'pending',
      earnedSoFar: Math.round(earnedSoFar),
      remainingWeight,
      scoreNeededPercent: Math.max(0, Math.round(requiredPercentageOnFinal)),
      rawScoreNeeded: Math.max(0, Math.round(rawScore)),
      maxScore,
      isPossible: requiredPercentageOnFinal <= 100
    };
  };

  const finalSim = calculateFinalNeeded();

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-400" />
            Weighted Grade Tracker & GPA Projections
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Transparent breakdown of internal assessments, labs, and projected end-semester performance
          </p>
        </div>

        <button
          onClick={() => setIsAIDrawerOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/40 text-xs font-bold transition-all"
        >
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Ask AI Grade Advisor</span>
        </button>
      </div>

      {/* Top GPA Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Cumulative CGPA</span>
            <span className="text-3xl font-extrabold text-white">{profile.currentGpa}</span>
            <span className="text-xs text-slate-400 block mt-0.5">Across Semesters 1–5</span>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-500/15 text-indigo-400">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Target SGPA</span>
            <span className="text-3xl font-extrabold text-amber-400">{profile.targetGpa}</span>
            <span className="text-xs text-slate-400 block mt-0.5">Goal for Semester {profile.semester}</span>
          </div>
          <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
            <Target className="w-6 h-6" />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Credits Registered</span>
            <span className="text-3xl font-extrabold text-emerald-400">
              {courses.reduce((sum, c) => sum + c.credits, 0)}
            </span>
            <span className="text-xs text-slate-400 block mt-0.5">{courses.length} Active Courses</span>
          </div>
          <div className="p-3 rounded-2xl bg-emerald-500/15 text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Course Grades Breakdown */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight">
            Course Performance Breakdown
          </h3>

          <div className="space-y-4">
            {coursePerformanceList.map(({ course, completedWeight, earnedWeight, currentPercentage }) => (
              <div key={course.id} className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 rounded text-xs font-mono font-bold text-white"
                        style={{ backgroundColor: `${course.color}30` }}
                      >
                        {course.code}
                      </span>
                      <h4 className="text-base font-bold text-white">{course.name}</h4>
                    </div>
                    <span className="text-xs text-slate-400 mt-1 block">
                      {course.credits} Credits • Instructor: {course.instructor}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-black text-indigo-300 block">{currentPercentage}%</span>
                    <span className="text-[10px] text-slate-400">Current Standing</span>
                  </div>
                </div>

                {/* Component Breakdown Table */}
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
                  {course.gradingComponents.map((comp) => (
                    <div key={comp.id} className="flex items-center justify-between">
                      <span className="text-slate-300">{comp.name} ({comp.weightagePercent}%)</span>
                      <span className="font-mono text-slate-400">
                        {comp.scoreObtained !== undefined ? (
                          <strong className="text-emerald-400">{comp.scoreObtained} / {comp.maxScore}</strong>
                        ) : (
                          <span className="text-slate-500 italic">Pending Exam</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <ProgressBar
                  value={currentPercentage}
                  max={100}
                  color={currentPercentage >= 85 ? 'emerald' : currentPercentage >= 70 ? 'indigo' : 'amber'}
                  size="sm"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: "What Score Do I Need on the Final?" Simulator */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-400" />
            Final Exam Target Simulator
          </h3>

          <div className="glass-card rounded-3xl p-6 border border-slate-800/80 space-y-5">
            <p className="text-xs text-slate-400 leading-relaxed">
              Calculate the exact score you need on your upcoming End-Semester examination to achieve your target course grade.
            </p>

            {/* Select Course */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Select Course</label>
              <select
                value={targetGradeCourseId}
                onChange={(e) => setTargetGradeCourseId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            {/* Desired Overall Percentage */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-1.5">
                <span>Target Final Grade / Standing</span>
                <span className="text-indigo-400 font-bold">{targetDesiredPercent}% (Grade {targetDesiredPercent >= 85 ? 'A' : targetDesiredPercent >= 75 ? 'B' : 'C'})</span>
              </div>
              <input
                type="range"
                min={60}
                max={98}
                value={targetDesiredPercent}
                onChange={(e) => setTargetDesiredPercent(Number(e.target.value))}
                className="w-full accent-indigo-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Projection Output Card */}
            {finalSim && (
              <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/40 space-y-3">
                <span className="text-xs font-bold text-indigo-300 block uppercase tracking-wider">
                  Target Projection Results
                </span>

                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-400">Score Needed on Final:</span>
                  <span className={`text-2xl font-black ${finalSim.isPossible ? 'text-white' : 'text-rose-400'}`}>
                    {finalSim.rawScoreNeeded} <span className="text-xs font-normal text-slate-400">/ {finalSim.maxScore}</span>
                  </span>
                </div>

                <div className="text-xs text-slate-300 space-y-1 pt-2 border-t border-indigo-500/20">
                  <p>• Earned so far: <strong>{finalSim.earnedSoFar} pts</strong> towards total 100.</p>
                  <p>
                    • You need to score at least <strong>{finalSim.scoreNeededPercent}%</strong> on the remaining final exam.
                  </p>
                  {!finalSim.isPossible && (
                    <p className="text-rose-400 font-semibold pt-1">
                      ⚠️ Note: Target requires over 100% on the final. Consider adjusting target to {finalSim.earnedSoFar + (finalSim.remainingWeight)}%.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
