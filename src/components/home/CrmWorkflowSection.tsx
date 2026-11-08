'use client';

import React, { useState } from 'react';
import { mockWorkflows } from '../../data/mockData';
import { WorkflowAutomation } from '../../types';
import { Workflow, Zap, PhoneCall, MessageSquare, Mail, Calendar, CheckCircle2, ArrowRight, Play, Check } from 'lucide-react';

export default function CrmWorkflowSection() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowAutomation>(mockWorkflows[0]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(-1);

  const handleSimulateWorkflow = () => {
    setIsSimulating(true);
    setCurrentStepIndex(0);

    const stepTimer = (index: number) => {
      if (index < selectedWorkflow.steps.length) {
        setTimeout(() => {
          setCurrentStepIndex(index);
          stepTimer(index + 1);
        }, 1100);
      } else {
        setTimeout(() => {
          setIsSimulating(false);
          setCurrentStepIndex(-1);
        }, 1500);
      }
    };

    stepTimer(1);
  };

  return (
    <section id="crm-workflows" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#070b14]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[450px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Workflow className="w-3.5 h-3.5 text-purple-400" />
            Autonomous Prospecting &amp; CRM Engine
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            Reach Every Prospect Across Every Channel in Under 45 Seconds
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Combine human-realistic voice calls, WhatsApp messages, SMS, and email into an unstoppable autonomous outreach engine that warms up cold leads and closes qualified meetings automatically.
          </p>
        </div>

        {/* Workflow Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Workflow Selector List */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 px-1 mb-2">
              Select an Active Automation Engine:
            </h3>

            {mockWorkflows.map((wf) => {
              const isSelected = selectedWorkflow.id === wf.id;
              return (
                <div
                  key={wf.id}
                  onClick={() => {
                    setSelectedWorkflow(wf);
                    setIsSimulating(false);
                    setCurrentStepIndex(-1);
                  }}
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-[#0f172a] border-indigo-500/50 shadow-lg shadow-indigo-500/15'
                      : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.05] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-white flex items-center gap-2">
                      <Zap className={`w-3.5 h-3.5 ${isSelected ? 'text-sky-400' : 'text-slate-400'}`} />
                      {wf.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                      {wf.successRate} success
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {wf.description}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-white/5">
                    <span>{wf.actionCount} Automated Steps</span>
                    <span className="font-mono">{wf.totalExecuted.toLocaleString()} Executed</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Interactive Workflow Pipeline Visualizer */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 bg-[#0e1628]/90 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-sky-400" />
                  {selectedWorkflow.name}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Trigger: <span className="text-indigo-300 font-mono">{selectedWorkflow.trigger}</span>
                </p>
              </div>

              <button
                onClick={handleSimulateWorkflow}
                disabled={isSimulating}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 hover:opacity-90 disabled:opacity-50 text-white shadow-md shadow-indigo-500/25 transition-all"
              >
                {isSimulating ? (
                  <>
                    <span className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>Executing Pipeline...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Test Run Automation</span>
                  </>
                )}
              </button>
            </div>

            {/* Sequence Steps */}
            <div className="space-y-4 relative">
              {selectedWorkflow.steps.map((step, idx) => {
                const isStepActive = isSimulating && currentStepIndex === idx;
                const isStepCompleted = isSimulating && currentStepIndex > idx;

                return (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      isStepActive
                        ? 'bg-indigo-600/20 border-indigo-500 shadow-lg shadow-indigo-500/30 scale-[1.02]'
                        : isStepCompleted
                        ? 'bg-emerald-950/20 border-emerald-500/40 text-slate-200'
                        : 'bg-white/5 border-white/5 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                            isStepCompleted
                              ? 'bg-emerald-500 text-white'
                              : isStepActive
                              ? 'bg-indigo-600 text-white animate-pulse'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {isStepCompleted ? <Check className="w-4 h-4" /> : `0${idx + 1}`}
                        </div>
                        <h4 className="text-sm font-semibold text-white">{step.title}</h4>
                      </div>

                      {isStepActive && (
                        <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20 animate-pulse">
                          PROCESSING...
                        </span>
                      )}
                      {isStepCompleted && (
                        <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> SUCCESS
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 pl-10 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Multi-channel Channels bar */}
            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <span className="font-medium text-slate-300">Synchronized Channels:</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-sky-400">
                  <PhoneCall className="w-3.5 h-3.5" /> AI Voice
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-emerald-400">
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-indigo-400">
                  <Mail className="w-3.5 h-3.5" /> Dynamic Email
                </span>
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-purple-400">
                  <Calendar className="w-3.5 h-3.5" /> CRM Calendar
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
