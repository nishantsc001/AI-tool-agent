'use client';

import React, { useState, useEffect, useRef } from 'react';
import { industryDemos } from '../../data/mockData';
import { Industry } from '../../types';
import { Phone, PhoneOff, Mic, Volume2, Sparkles, CheckCircle2, Clock, Activity, ArrowRight, ShieldAlert } from 'lucide-react';

interface VoiceAgentDemoProps {
  onOpenBookingModal: (industry?: string) => void;
}

export default function VoiceAgentDemo({ onOpenBookingModal }: VoiceAgentDemoProps) {
  const [activeIndustry, setActiveIndustry] = useState<Industry>('real-estate');
  const [callState, setCallState] = useState<'idle' | 'calling' | 'connected' | 'completed'>('idle');
  const [currentSpeaker, setCurrentSpeaker] = useState<'agent' | 'user' | null>(null);
  const [displayedAgentText, setDisplayedAgentText] = useState('');
  const [displayedUserText, setDisplayedUserText] = useState('');
  const [callTimer, setCallTimer] = useState(0);

  const activeDemo = industryDemos[activeIndustry];
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Timer counter when call is connected
  useEffect(() => {
    if (callState === 'connected') {
      timerRef.current = setInterval(() => {
        setCallTimer((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (callState === 'idle') setCallTimer(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [callState]);

  // Speech simulation logic
  const handleStartCall = () => {
    setCallState('calling');
    setDisplayedUserText('');
    setDisplayedAgentText('');

    // Simulate connecting
    setTimeout(() => {
      setCallState('connected');
      setCurrentSpeaker('user');

      // User speaks first
      let charIndex = 0;
      const userText = activeDemo.sampleAudio;
      const userInterval = setInterval(() => {
        if (charIndex <= userText.length) {
          setDisplayedUserText(userText.slice(0, charIndex));
          charIndex += 2;
        } else {
          clearInterval(userInterval);
          // AI Agent replies after 450ms latency
          setTimeout(() => {
            setCurrentSpeaker('agent');
            // Browser speech synthesis if supported
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
              const utterance = new SpeechSynthesisUtterance(activeDemo.agentResponse);
              utterance.rate = 1.05;
              utterance.pitch = 1.0;
              window.speechSynthesis.speak(utterance);
            }

            let agentCharIndex = 0;
            const agentText = activeDemo.agentResponse;
            const agentInterval = setInterval(() => {
              if (agentCharIndex <= agentText.length) {
                setDisplayedAgentText(agentText.slice(0, agentCharIndex));
                agentCharIndex += 3;
              } else {
                clearInterval(agentInterval);
                setTimeout(() => {
                  setCallState('completed');
                }, 1500);
              }
            }, 30);
          }, 450);
        }
      }, 35);
    }, 1200);
  };

  const handleEndCall = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCallState('idle');
    setDisplayedUserText('');
    setDisplayedAgentText('');
    setCurrentSpeaker(null);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="voice-agents" className="py-14 sm:py-16 md:py-20 relative overflow-hidden bg-[#070b14]">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Mic className="w-3.5 h-3.5" />
            Human-Realistic Telephony
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
            AI Voice Calling Agents That Sound Indistinguishable From Humans
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Handle thousands of concurrent inbound customer calls, qualify leads within 45 seconds of website form submission, and book calendar slots straight into your CRM with zero hold times.
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {(Object.keys(industryDemos) as Industry[]).map((indKey) => {
            const item = industryDemos[indKey];
            const isActive = activeIndustry === indKey;
            return (
              <button
                key={indKey}
                onClick={() => {
                  handleEndCall();
                  setActiveIndustry(indKey);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/25 scale-105'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Interactive Voice Simulator Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Interactive Phone & Voice Controller */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 border border-white/15 bg-[#0f172a]/80 shadow-2xl flex flex-col justify-between">
            <div>
              {/* Call Status Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-3.5 h-3.5 rounded-full ${
                    callState === 'connected' ? 'bg-emerald-400 animate-pulse' :
                    callState === 'calling' ? 'bg-amber-400 animate-ping' :
                    'bg-slate-500'
                  }`} />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{activeDemo.name} Assistant</h3>
                    <p className="text-xs text-slate-400">{activeDemo.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs px-2.5 py-1 rounded bg-white/5 text-slate-300 border border-white/10">
                    {formatTimer(callTimer)}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    &lt; 460ms Latency
                  </span>
                </div>
              </div>

              {/* Call Display Box */}
              <div className="min-h-[220px] rounded-xl bg-[#090e1a] p-5 border border-white/5 flex flex-col justify-between space-y-4">
                
                {/* Caller side */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">Customer (Caller):</span>
                    {currentSpeaker === 'user' && (
                      <span className="flex items-center gap-1 text-[11px] text-amber-400">
                        <Mic className="w-3 h-3 animate-pulse" /> Speaking...
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-200 bg-white/5 p-3 rounded-lg border border-white/5">
                    {displayedUserText || (
                      <span className="text-slate-500 italic">
                        Click &quot;Simulate Call&quot; to test conversation...
                      </span>
                    )}
                  </p>
                </div>

                {/* AI Agent side */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sky-400">Synthetix Voice AI:</span>
                      {currentSpeaker === 'agent' && (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-400">
                          <Volume2 className="w-3.5 h-3.5 animate-bounce" /> Responding in real-time
                        </span>
                      )}
                    </div>
                    {callState === 'connected' && (
                      <span className="text-[10px] text-emerald-400 font-mono">Audio Synthesized 24kHz</span>
                    )}
                  </div>
                  <p className="text-sm text-white bg-indigo-950/40 p-3 rounded-lg border border-indigo-500/20 font-medium">
                    {displayedAgentText || (
                      <span className="text-slate-500 italic">
                        AI waiting for caller input...
                      </span>
                    )}
                  </p>
                </div>

                {/* Waveform indicator */}
                {callState === 'connected' && (
                  <div className="flex items-center justify-center gap-1 h-8 pt-2">
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-1" />
                    <span className="w-1 bg-indigo-400 rounded-full animate-wave-3" />
                    <span className="w-1 bg-purple-400 rounded-full animate-wave-2" />
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-5" />
                    <span className="w-1 bg-emerald-400 rounded-full animate-wave-4" />
                    <span className="w-1 bg-indigo-400 rounded-full animate-wave-1" />
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-2" />
                    <span className="w-1 bg-purple-400 rounded-full animate-wave-3" />
                    <span className="w-1 bg-sky-400 rounded-full animate-wave-1" />
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Call Buttons */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                {callState === 'idle' || callState === 'completed' ? (
                  <button
                    onClick={handleStartCall}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
                  >
                    <Phone className="w-4 h-4 animate-bounce" />
                    <span>Simulate Live Call</span>
                  </button>
                ) : (
                  <button
                    onClick={handleEndCall}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30 transition-all active:scale-95"
                  >
                    <PhoneOff className="w-4 h-4" />
                    <span>End Simulation</span>
                  </button>
                )}

                <button
                  onClick={() => onOpenBookingModal(activeDemo.name)}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-sky-300 border border-sky-500/20 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>Call My Real Phone</span>
                </button>
              </div>

              <div className="text-xs text-slate-400 flex items-center gap-2">
                <ShieldAlert className="w-3.5 h-3.5 text-slate-500" />
                <span>Simulates live browser voice playback</span>
              </div>
            </div>
          </div>

          {/* Right: Key Features & Benchmark Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            {/* Metric highlight box */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424]">
              <h4 className="text-sm font-semibold text-slate-200 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                Industry Proven Benchmarks
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-xl font-bold text-emerald-400">{activeDemo.metrics.closeRateIncrease}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Booking Lift</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-xl font-bold text-sky-400">{activeDemo.metrics.responseTime}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Speed to Lead</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-xl font-bold text-indigo-400">{activeDemo.metrics.missedCallsSaved}</div>
                  <div className="text-[11px] text-slate-400 mt-1">Inbound Saved</div>
                </div>
              </div>
            </div>

            {/* Feature List */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 bg-[#0d1424] space-y-4">
              <h4 className="text-sm font-semibold text-white">Full Voice Agent Capabilities</h4>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">2-Way Natural Interruption Handling</h5>
                    <p className="text-[11px] text-slate-400">Callers can interrupt naturally at any point; the AI halts and adapts seamlessly.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">Live Calendar & Software Sync</h5>
                    <p className="text-[11px] text-slate-400">Direct integration into Google Calendar, Outlook, Dentrix, Salesforce, and HubSpot.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">Automatic Sentiment & Call Scoring</h5>
                    <p className="text-[11px] text-slate-400">Every call is transcribed, summarized, and scored for immediate sales rep review.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">Infinite Concurrent Scaling</h5>
                    <p className="text-[11px] text-slate-400">Receive 1,000 inbound calls simultaneously during ad surges without a busy signal.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenBookingModal()}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
                >
                  <span>Build Custom Voice Agent for My Company</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
