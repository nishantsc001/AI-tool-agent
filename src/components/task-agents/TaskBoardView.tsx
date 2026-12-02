'use client';

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Play, 
  Database, 
  TrendingUp, 
  Sparkles, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  RefreshCw, 
  ChevronRight, 
  Trash2, 
  Tag, 
  ArrowUpRight,
  Zap,
  Ticket
} from 'lucide-react';
import { TaskTicket, TaskPriority, TaskStatus, TaskCategory } from '@/types/taskAgents';

interface TaskBoardViewProps {
  tasks: TaskTicket[];
  onSelectTask: (task: TaskTicket) => void;
  onUpdateTask: (task: TaskTicket) => void;
  onDeleteTask: (taskId: string) => void;
  onCheckApiForTask: (task: TaskTicket) => void;
  onRunOutcomeAnalyzer: (task: TaskTicket) => void;
  selectedBotFilter: string | null;
  checkingTaskId: string | null;
}

export default function TaskBoardView({
  tasks,
  onSelectTask,
  onUpdateTask,
  onDeleteTask,
  onCheckApiForTask,
  onRunOutcomeAnalyzer,
  selectedBotFilter,
  checkingTaskId,
}: TaskBoardViewProps) {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (selectedBotFilter && t.assignedBotId !== selectedBotFilter) return false;
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.assignedBotName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const getPriorityBadge = (priority: TaskPriority) => {
    switch (priority) {
      case 'p1-urgent':
        return { label: 'P1 Urgent', bg: 'bg-red-500/10 text-red-400 border-red-500/30' };
      case 'p2-high':
        return { label: 'P2 High', bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'p3-medium':
        return { label: 'P3 Medium', bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 'p4-low':
        return { label: 'P4 Low', bg: 'bg-gray-500/10 text-gray-400 border-gray-500/30' };
    }
  };

  const getStatusBadge = (status: TaskStatus) => {
    switch (status) {
      case 'pending':
        return { label: 'Pending Queue', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' };
      case 'in-progress':
        return { label: 'In Progress', color: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 'completed':
        return { label: 'Completed', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'blocked':
        return { label: 'Blocked', color: 'bg-red-500/10 text-red-400 border-red-500/30' };
      default:
        return { label: 'Inbox', color: 'bg-gray-500/10 text-gray-400 border-gray-500/30' };
    }
  };

  const kanbanColumns: { status: TaskStatus; title: string; desc: string; color: string }[] = [
    { status: 'pending', title: 'Pending Queue', desc: 'Awaiting API availability drop or action', color: 'text-amber-400' },
    { status: 'in-progress', title: 'In Progress', desc: 'Executing milestone action checklist', color: 'text-blue-400' },
    { status: 'completed', title: 'Completed & Analyzed', desc: 'All milestones satisfied with telemetry', color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-4">
      {/* Filter and Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 bg-[#14171D] p-3 rounded-xl border border-[#232730]">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-1">
          {[
            { id: 'all', label: 'All Tasks', count: tasks.length },
            { id: 'pending', label: 'Pending', count: tasks.filter((t) => t.status === 'pending').length },
            { id: 'in-progress', label: 'In Progress', count: tasks.filter((t) => t.status === 'in-progress').length },
            { id: 'completed', label: 'Completed', count: tasks.filter((t) => t.status === 'completed').length },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                statusFilter === tab.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white hover:bg-[#1E232E]'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${statusFilter === tab.id ? 'bg-blue-700 text-white' : 'bg-[#1F2533] text-gray-400'}`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search & View Toggle */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter tasks or bots..."
              className="pl-8 pr-3 py-1.5 rounded-lg bg-[#0E1116] border border-[#282E3C] focus:border-blue-500 focus:outline-none text-white text-xs w-48 lg:w-60"
            />
          </div>

          <div className="flex items-center border border-[#282E3C] rounded-lg p-0.5 bg-[#0E1116]">
            <button
              onClick={() => setViewMode('kanban')}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                viewMode === 'kanban' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Kanban View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-md cursor-pointer transition-colors ${
                viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="List View"
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Kanban View */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {kanbanColumns.map((col) => {
            const columnTasks = filteredTasks.filter((t) => t.status === col.status);

            return (
              <div
                key={col.status}
                className="rounded-xl border border-[#232730] bg-[#101318] p-3 flex flex-col min-h-[500px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#232730]">
                  <div>
                    <h3 className={`text-xs font-bold uppercase tracking-wider ${col.color} flex items-center gap-1.5`}>
                      <span>{col.title}</span>
                      <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#1E232E] text-gray-300">
                        {columnTasks.length}
                      </span>
                    </h3>
                    <p className="text-[10px] text-gray-500 mt-0.5">{col.desc}</p>
                  </div>
                </div>

                {/* Column Cards */}
                <div className="space-y-3 flex-1 overflow-y-auto">
                  {columnTasks.length === 0 ? (
                    <div className="h-32 border border-dashed border-[#232730] rounded-xl flex items-center justify-center text-center p-4">
                      <span className="text-xs text-gray-500">No tasks in this lane</span>
                    </div>
                  ) : (
                    columnTasks.map((task) => {
                      const priority = getPriorityBadge(task.priority);
                      const isCheckingApi = checkingTaskId === task.id;

                      return (
                        <div
                          key={task.id}
                          className="group relative rounded-xl border border-[#232730] bg-[#14171D] hover:border-[#384152] p-3.5 transition-all shadow-sm space-y-3 cursor-pointer"
                          onClick={() => onSelectTask(task)}
                        >
                          {/* Top Tag Row */}
                          <div className="flex items-center justify-between gap-2">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold border ${priority.bg}`}>
                              {priority.label}
                            </span>
                            <div className="flex items-center gap-1.5 text-xs">
                              <span className="text-sm">{task.assignedBotAvatar}</span>
                              <span className="text-gray-300 font-medium text-[11px] truncate max-w-[100px]">
                                {task.assignedBotName}
                              </span>
                            </div>
                          </div>

                          {/* Task Title & Description */}
                          <div>
                            <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
                              {task.title}
                            </h4>
                            <p className="text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                              {task.description}
                            </p>
                          </div>

                          {/* Live Ticket Availability Badge if connected */}
                          {task.apiData && (
                            <div className="p-2 rounded-lg bg-[#0E1116] border border-[#232730] text-[11px] space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-gray-400 flex items-center gap-1">
                                  <Ticket className="w-3 h-3 text-blue-400" />
                                  API Feed:
                                </span>
                                <span className={`font-mono text-[10px] px-1.5 py-0.2 rounded ${
                                  task.apiData.currentStatus === 'AVAILABLE' || task.apiData.currentStatus === 'FEW_LEFT'
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                                }`}>
                                  {task.apiData.currentStatus}
                                </span>
                              </div>
                              <div className="text-[10px] text-gray-300 flex items-center justify-between">
                                <span>Seats: <strong className="text-emerald-400">{task.apiData.availableCount ?? 0}</strong></span>
                                {task.apiData.price && <span>Price: <strong className="text-white">{task.apiData.price}</strong></span>}
                              </div>
                            </div>
                          )}

                          {/* Action Plan Progress Bar */}
                          {task.actionPlan && (
                            <div className="space-y-1 pt-1 border-t border-[#1F2533]">
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-gray-400">Action Plan:</span>
                                <span className="text-gray-200 font-medium">
                                  {task.actionPlan.progress}% ({task.actionPlan.steps.filter((s) => s.status === 'completed').length}/{task.actionPlan.steps.length})
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-[#1F2533] overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300"
                                  style={{ width: `${task.actionPlan.progress}%` }}
                                />
                              </div>
                            </div>
                          )}

                          {/* Card Footer Actions */}
                          <div 
                            className="pt-2 border-t border-[#1F2533] flex items-center justify-between text-xs"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="flex items-center gap-1">
                              {task.apiData && (
                                <button
                                  type="button"
                                  onClick={() => onCheckApiForTask(task)}
                                  disabled={isCheckingApi}
                                  className="p-1 rounded text-gray-400 hover:text-blue-400 hover:bg-[#1E232E] transition-colors cursor-pointer"
                                  title="Poll live API now"
                                >
                                  <RefreshCw className={`w-3.5 h-3.5 ${isCheckingApi ? 'animate-spin text-blue-400' : ''}`} />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onSelectTask(task)}
                                className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#1F2533] hover:bg-[#282E3C] text-gray-200 transition-colors cursor-pointer flex items-center gap-1"
                              >
                                <span>Plan</span>
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {task.status === 'completed' && !task.outcome && (
                                <button
                                  type="button"
                                  onClick={() => onRunOutcomeAnalyzer(task)}
                                  className="px-2 py-0.5 rounded text-[11px] font-medium bg-purple-600/20 hover:bg-purple-600 text-purple-300 hover:text-white transition-colors cursor-pointer"
                                  title="Analyze task outcome"
                                >
                                  Analyze
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onDeleteTask(task.id)}
                                className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                                title="Delete Task"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List Table View */
        <div className="rounded-xl border border-[#232730] bg-[#14171D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-[#0E1116] border-b border-[#232730] text-[11px] uppercase tracking-wider text-gray-400">
                <tr>
                  <th className="px-4 py-3">Task / Ticket</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Assigned Bot</th>
                  <th className="px-4 py-3">API Data Feed</th>
                  <th className="px-4 py-3">Action Progress</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2533]">
                {filteredTasks.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                      No matching tasks found.
                    </td>
                  </tr>
                ) : (
                  filteredTasks.map((task) => {
                    const priority = getPriorityBadge(task.priority);
                    const status = getStatusBadge(task.status);

                    return (
                      <tr 
                        key={task.id}
                        className="hover:bg-[#181C24] transition-colors cursor-pointer"
                        onClick={() => onSelectTask(task)}
                      >
                        <td className="px-4 py-3">
                          <div className="font-semibold text-white">{task.title}</div>
                          <div className="text-[11px] text-gray-400 truncate max-w-xs">{task.description}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${priority.bg}`}>
                            {priority.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${status.color}`}>
                            {status.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center gap-1.5">
                            <span>{task.assignedBotAvatar}</span>
                            <span className="text-gray-200">{task.assignedBotName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {task.apiData ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              <Ticket className="w-3 h-3" />
                              {task.apiData.currentStatus} ({task.apiData.availableCount ?? 0})
                            </span>
                          ) : (
                            <span className="text-gray-500 text-[11px]">N/A</span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="w-28 space-y-1">
                            <div className="text-[10px] text-gray-400 text-right">
                              {task.actionPlan?.progress ?? 0}%
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-[#1F2533] overflow-hidden">
                              <div
                                className="h-full bg-blue-500"
                                style={{ width: `${task.actionPlan?.progress ?? 0}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => onSelectTask(task)}
                              className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#1F2533] hover:bg-[#282E3C] text-white transition-colors cursor-pointer"
                            >
                              Open Plan
                            </button>
                            <button
                              onClick={() => onDeleteTask(task.id)}
                              className="p-1 rounded text-gray-500 hover:text-red-400 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
