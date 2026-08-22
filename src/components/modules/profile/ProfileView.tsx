import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import {
  User,
  GraduationCap,
  Award,
  Target,
  Code,
  Sparkles,
  Save,
  Plus,
  X
} from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { profile, updateProfile, showToast } = useApp();

  const [name, setName] = useState(profile.name);
  const [degree, setDegree] = useState(profile.degree);
  const [institution, setInstitution] = useState(profile.institution);
  const [semester, setSemester] = useState(profile.semester);
  const [targetGpa, setTargetGpa] = useState(profile.targetGpa);
  const [currentGpa, setCurrentGpa] = useState(profile.currentGpa);

  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [newSkill, setNewSkill] = useState('');

  const [goals, setGoals] = useState<string[]>(profile.goals);
  const [newGoal, setNewGoal] = useState('');

  const [interests, setInterests] = useState<string[]>(profile.interests);
  const [newInterest, setNewInterest] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name,
      degree,
      institution,
      semester: Number(semester),
      targetGpa: Number(targetGpa),
      currentGpa: Number(currentGpa),
      skills,
      goals,
      interests
    });

    showToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'Student profile details saved successfully.'
    });
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => setSkills(skills.filter((_, i) => i !== index));

  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([...goals, newGoal.trim()]);
      setNewGoal('');
    }
  };

  const removeGoal = (index: number) => setGoals(goals.filter((_, i) => i !== index));

  const addInterest = () => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests([...interests, newInterest.trim()]);
      setNewInterest('');
    }
  };

  const removeInterest = (index: number) => setInterests(interests.filter((_, i) => i !== index));

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <User className="w-6 h-6 text-indigo-400" />
          Student Profile & Career Goals
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Define your academic baseline, technical skills, interests, and milestones
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Basic Academic Info */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            Academic Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">University / Institution</label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Degree & Major</label>
              <input
                type="text"
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Semester</label>
                <input
                  type="number"
                  value={semester}
                  onChange={(e) => setSemester(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Current GPA</label>
                <input
                  type="number"
                  step="0.01"
                  value={currentGpa}
                  onChange={(e) => setCurrentGpa(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Target GPA</label>
                <input
                  type="number"
                  step="0.01"
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Goals & Milestones */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Target className="w-5 h-5 text-amber-400" />
            Key Student Milestones & Goals
          </h3>

          <div className="space-y-2">
            {goals.map((goal, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-200">
                <span>{goal}</span>
                <button
                  type="button"
                  onClick={() => removeGoal(i)}
                  className="text-slate-500 hover:text-rose-400 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                placeholder="Add a new academic or personal goal..."
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={addGoal}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>
        </div>

        {/* Skills & Domains */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 space-y-4">
          <h3 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
            <Code className="w-5 h-5 text-emerald-400" />
            Technical Skills & Interests
          </h3>

          {/* Skills Badges */}
          <div>
            <span className="text-xs text-slate-400 block mb-2 font-medium">Technical Competencies</span>
            <div className="flex flex-wrap gap-2 mb-3">
              {skills.map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-medium"
                >
                  <span>{skill}</span>
                  <button type="button" onClick={() => removeSkill(i)} className="hover:text-white">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Add a skill (e.g. Verilog, Python)..."
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Skill
              </button>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-soft hover:shadow-glow transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Updates</span>
          </button>
        </div>
      </form>
    </div>
  );
};
