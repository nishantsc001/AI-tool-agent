'use client';

import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Play, 
  Bot, 
  Database, 
  TrendingUp, 
  Sparkles, 
  ChevronRight,
  Terminal,
  RefreshCw,
  Zap
} from 'lucide-react';
import { TaskTicket, ActionPlanStep } from '@/types/taskAgents';

interface ActionPlannerDrawerProps {
  task: TaskTicket | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateTask: (task: TaskTicket) => void;
  onRunOutcomeAnalyzer: (task: TaskTicket) => void;
}

export default function ActionPlannerDrawer({
  task,
  isOpen,
  onClose,
  onUpdateTask,
  onRunOutcomeAnalyzer,
}: ActionPlannerDrawerProps) {
  const [isExecutingStep, setIsExecutingStep] = useState(false);

  if (!isOpen || !task) return null;

  const steps = task.actionPlan?.steps || [];
  const completedCount = steps.filter((s) => s.status === 'completed').length;
  const progressPercent = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  const handleExecuteNextStep = async () => {
    const nextStepIndex = steps.findIndex((s) => s.status === 'pending' || s.status === 'running');
    if (nextStepIndex === -1) return;

    setIsExecutingStep(true);

    try {
      // Simulate step execution delay
      await new Promise((r) => setTimeout(r, 800));

      const updatedSteps = [...steps];
      const targetStep = updatedSteps[nextStepIndex];
      targetStep.status = 'completed';
      targetStep.completedAt = 'Just now';
      targetStep.logOutput = targetStep.requiresApiCheck 
        ? 'API condition verified: 200 OK. Criteria verified.' 
        : 'Action executed successfully by autonomous agent.';

      const newCompleted = updatedSteps.filter((s) => s.status === 'completed').length;
      const newProgress = Math.round((newCompleted / updatedSteps.length) * 100);

      const allCompleted = newCompleted === updatedSteps.length;

      const updatedTask: TaskTicket = {
        ...task,
        status: allCompleted ? 'completed' : 'in-progress',
        actionPlan: {
          steps: updatedSteps,
          progress: newProgress
        },
        updatedAt: new Date().toISOString()
      };

      onUpdateTask(updatedTask);

      if (allCompleted) {
        onRunOutcomeAnalyzer(updatedTask);
      }
    } finally {
      setIsExecutingStep(false);
    }
  };

  const handleToggleStep = (stepId: string) => {
    const updatedSteps = steps.map((s) => {
      if (s.id === stepId) {
        const nextStatus = s.status === 'completed' ? 'pending' : 'completed';
        return {
          ...s,
          status: nextStatus as ActionPlanStep['status'],
          completedAt: nextStatus === 'completed' ? 'Just now' : undefined
        };
      }
      return s;
    });

    const newCompleted = updatedSteps.filter((s) => s.status === 'completed').length;
    const newProgress = Math.round((newCompleted / updatedSteps.length) * 100);

    const updatedTask: TaskTicket = {
      ...task,
      status: newProgress === 100 ? 'completed' : 'in-progress',
      actionPlan: {
        steps: updatedSteps,
        progress: newProgress
      },
      updatedAt: new Date().toISOString()
    };

    onUpdateTask(updatedTask);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div 
          className="w-screen max-w-xl bg-[#20293A] border-l border-[#282E3C] shadow-2xl flex flex-col justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-[#344056] bg-[#0E1116] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xl">{task.assignedBotAvatar}</span>
                <div>
                  <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Action Plan & Tracker
                  </div>
                  <div className="text-xs text-gray-400">
                    Assigned: <strong className="text-white">{task.assignedBotName}</strong>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#344056] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-base font-bold text-white leading-snug">
              {task.title}
            </h2>

            {/* Progress Meter */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Execution Progress: <strong>{progressPercent}%</strong></span>
                </span>
                <span className="text-gray-300 font-medium">
                  {completedCount} of {steps.length} steps completed
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#1C212B] overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Drawer Content / Steps */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs text-gray-300">
            {/* Live API Context Banner if present */}
            {task.apiData && (
              <div className="p-3.5 rounded-xl border border-blue-500/30 bg-blue-500/5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-blue-300 font-semibold text-xs">
                    <Database className="w-3.5 h-3.5 text-blue-400" />
                    <span>Live Ticket Availability Stream</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {task.apiData.currentStatus}
                  </span>
                </div>
                <div className="text-[11px] text-gray-300">
                  {task.apiData.rawSummary}
                </div>
                {task.apiData.price && (
                  <div className="text-[11px] text-gray-400 flex items-center gap-3">
                    <span>Target Price: <strong className="text-white">{task.apiData.price}</strong></span>
                    <span>Seats Available: <strong className="text-emerald-400">{task.apiData.availableCount ?? 0}</strong></span>
                  </div>
                )}
              </div>
            )}

            {/* Step-by-step checklist */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-200 uppercase tracking-wider">
                  Sequential Milestone Execution
                </span>
                <button
                  onClick={handleExecuteNextStep}
                  disabled={isExecutingStep || progressPercent === 100}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-600/20 cursor-pointer disabled:opacity-40"
                >
                  <Play className={`w-3 h-3 ${isExecutingStep ? 'animate-spin' : ''}`} />
                  <span>{isExecutingStep ? 'Agent Running...' : 'Execute Next Step'}</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {steps.map((step, idx) => {
                  const isDone = step.status === 'completed';
                  const isRunning = step.status === 'running';

                  return (
                    <div
                      key={step.id}
                      className={`p-3 rounded-xl border transition-all ${
                        isDone
                          ? 'border-emerald-500/30 bg-emerald-500/5'
                          : isRunning
                          ? 'border-blue-500/50 bg-blue-500/5 ring-1 ring-blue-500/20'
                          : 'border-[#344056] bg-[#0E1116]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => handleToggleStep(step.id)}
                          className="mt-0.5 text-gray-400 hover:text-emerald-400 transition-colors cursor-pointer"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <div className="h-4 w-4 rounded-full border border-gray-500 hover:border-emerald-400" />
                          )}
                        </button>

                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className={`font-semibold text-xs ${isDone ? 'text-gray-300 line-through' : 'text-white'}`}>
                              Step {idx + 1}: {step.title}
                            </span>
                            {step.completedAt && (
                              <span className="text-[10px] text-gray-500">
                                {step.completedAt}
                              </span>
                            )}
                          </div>

                          <p className="text-[11px] text-gray-400">
                            {step.description}
                          </p>

                          {step.logOutput && (
                            <div className="mt-2 p-2 rounded-lg bg-[#080A0D] border border-[#1A1F29] text-[10px] font-mono text-emerald-400 flex items-start gap-1.5">
                              <Terminal className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                              <span className="break-all">{step.logOutput}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Outcome section if completed */}
            {task.outcome && (
              <div className="p-4 rounded-xl border border-purple-500/30 bg-purple-500/5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span className="font-bold text-xs text-purple-300">Outcome Evaluation Report</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    Grade {task.outcome.efficiencyGrade} ({task.outcome.score}%)
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {task.outcome.summary}
                </p>
                <div className="text-[11px] text-gray-400 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Time Saved: <strong className="text-white">{task.outcome.timeSavedMinutes} minutes</strong></span>
                </div>
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-[#344056] bg-[#0E1116] flex items-center justify-between">
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => onRunOutcomeAnalyzer(task)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white shadow-md shadow-purple-600/30 transition-all cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Run Outcome Analyzer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
