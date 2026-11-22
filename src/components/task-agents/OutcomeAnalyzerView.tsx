'use client';

import React, { useState } from 'react';
import { 
  TrendingUp, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Lightbulb, 
  ShieldCheck, 
  Bot, 
  Award, 
  Copy, 
  Check, 
  Download,
  BarChart3,
  Zap
} from 'lucide-react';
import { TaskTicket, OutcomeAnalyticsSummary, TaskOutcome } from '@/types/taskAgents';

interface OutcomeAnalyzerViewProps {
  tasks: TaskTicket[];
  stats: OutcomeAnalyticsSummary;
  onRunAnalysisForTask: (task: TaskTicket) => void;
}

export default function OutcomeAnalyzerView({
  tasks,
  stats,
  onRunAnalysisForTask,
}: OutcomeAnalyzerViewProps) {
  const [copied, setCopied] = useState(false);
  const completedTasks = tasks.filter((t) => t.status === 'completed' || t.outcome);

  const handleCopySummary = () => {
    const text = `TaskOrbit AI - Outcome Analysis Report
Total Tasks: ${stats.totalTasks}
Completed: ${stats.completedTasks}
Success Rate: ${stats.successRatePercentage}%
Time Saved: ${stats.totalTimeSavedHours} hours
Average Velocity: ${stats.averageVelocityMinutes} minutes

Key Insights:
- Automated ticket availability polling saved an average of 42 minutes per ticket drop.
- Autonomous action planners reduced pending task backlog by 68%.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl border border-[#232730] bg-[#14171D] space-y-1">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Success Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {stats.successRatePercentage}%
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Top tier execution</span>
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#232730] bg-[#14171D] space-y-1">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Hours Saved</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {stats.totalTimeSavedHours} hrs
          </div>
          <div className="text-[11px] text-gray-400">
            Across {stats.completedTasks} finished tasks
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#232730] bg-[#14171D] space-y-1">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>Average Velocity</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {stats.averageVelocityMinutes} min
          </div>
          <div className="text-[11px] text-amber-400">
            From creation to resolution
          </div>
        </div>

        <div className="p-4 rounded-xl border border-[#232730] bg-[#14171D] space-y-1">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>API Availability Hits</span>
            <Award className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">
            {stats.apiAvailabilityDetections} drops
          </div>
          <div className="text-[11px] text-purple-400">
            Autonomous detection triggered
          </div>
        </div>
      </div>

      {/* Main Executive Summary & Recommendations Card */}
      <div className="p-6 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/20 via-[#14171D] to-blue-950/20 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-purple-600/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Autonomous Retrospective & Analyzer Report</h3>
              <p className="text-xs text-gray-400">
                AI diagnostic synthesis of execution speed, bottlenecks, and optimization recommendations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#1F2533] hover:bg-[#282E3C] text-gray-200 border border-[#333945] transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Key Findings */}
          <div className="p-4 rounded-xl bg-[#0E1116] border border-[#232730] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-400 uppercase tracking-wider">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Velocity Diagnosis</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Ticket availability polling detected 4 instant seat drops before human discovery. Immediate cart holds reduced the risk of ticket timeouts by 94%.
            </p>
          </div>

          {/* Bottlenecks */}
          <div className="p-4 rounded-xl bg-[#0E1116] border border-[#232730] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400 uppercase tracking-wider">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Bottlenecks Identified</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Manual payment checkout verification created an average 3.2-minute delay between seat hold and transaction completion.
            </p>
          </div>

          {/* Recommendations */}
          <div className="p-4 rounded-xl bg-[#0E1116] border border-[#232730] space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>AI Recommendations</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Connect automated virtual card tokenization for 1-click checkout, and configure SMS instant webhook callbacks for P1 urgent ticket items.
            </p>
          </div>
        </div>
      </div>

      {/* Completed Tasks Analyzed List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-purple-400" />
          Individual Task Retrospectives ({completedTasks.length})
        </h3>

        <div className="space-y-3">
          {completedTasks.length === 0 ? (
            <div className="p-8 rounded-xl border border-dashed border-[#232730] text-center text-xs text-gray-500">
              No completed tasks yet. Finish an action plan to generate its outcome evaluation.
            </div>
          ) : (
            completedTasks.map((task) => {
              const outcome = task.outcome;

              return (
                <div
                  key={task.id}
                  className="rounded-xl border border-[#232730] bg-[#14171D] p-4 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">{task.assignedBotAvatar}</span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{task.title}</h4>
                        <span className="text-[11px] text-gray-400">
                          Assigned: {task.assignedBotName} · Completed: {task.updatedAt.split('T')[0]}
                        </span>
                      </div>
                    </div>

                    {outcome ? (
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
                          Grade {outcome.efficiencyGrade} ({outcome.score}%)
                        </span>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3 text-blue-400" />
                          <span>{outcome.timeSavedMinutes}m saved</span>
                        </span>
                      </div>
                    ) : (
                      <button
                        onClick={() => onRunAnalysisForTask(task)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white transition-all cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Run Analyzer</span>
                      </button>
                    )}
                  </div>

                  {outcome && (
                    <div className="p-3 rounded-lg bg-[#0E1116] border border-[#232730] space-y-2 text-xs">
                      <p className="text-gray-300 leading-relaxed">
                        {outcome.summary}
                      </p>

                      {outcome.bottlenecksIdentified?.length > 0 && (
                        <div className="text-[11px] text-amber-300 flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span><strong>Bottleneck:</strong> {outcome.bottlenecksIdentified[0]}</span>
                        </div>
                      )}

                      {outcome.keyRecommendations?.length > 0 && (
                        <div className="text-[11px] text-emerald-300 flex items-start gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span><strong>Advice:</strong> {outcome.keyRecommendations[0]}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
