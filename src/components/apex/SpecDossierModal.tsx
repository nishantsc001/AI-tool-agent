'use client';

import React, { useEffect, useState } from 'react';
import { CapabilitySpec } from '@/data/apexData';
import { X, Copy, Check, Code2, ShieldCheck, Terminal } from 'lucide-react';

interface SpecDossierModalProps {
  spec: CapabilitySpec | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function SpecDossierModal({
  spec,
  isOpen,
  onClose,
}: SpecDossierModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !spec) return null;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(spec.interfaceContract.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 font-sans text-[#0F172A]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 font-mono-code text-xs text-[#2563EB] font-semibold">
            <Code2 className="w-4 h-4" />
            <span>
              SPEC CONTRACT DOSSIER: [{spec.code}] // {spec.title}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-slate-200 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contract Metadata */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[#64748B]">
          <div>
            FILE: <span className="text-[#0F172A] font-semibold">{spec.interfaceContract.filename}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>LANGUAGE: TYPESCRIPT 5.X</span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-2 py-0.5 border border-slate-200 hover:border-slate-400 rounded text-[11px] text-[#475569] hover:text-[#0F172A] flex items-center gap-1 cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-[#059669]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>
        </div>

        {/* Code Snippet */}
        <div className="mt-3 p-4 bg-slate-900 text-slate-100 rounded-xl border border-slate-800 overflow-x-auto">
          <pre className="font-mono-code text-xs leading-relaxed">
            <code>{spec.interfaceContract.code}</code>
          </pre>
        </div>

        {/* Specifications Matrix in Modal */}
        <div className="mt-4 border border-slate-200 rounded-xl overflow-hidden">
          <table className="w-full text-left font-mono-code text-[11px]">
            <tbody className="divide-y divide-slate-200">
              {spec.specifications.map((row, idx) => (
                <tr key={idx} className="bg-slate-50">
                  <td className="py-2 px-3 text-[#475569]">{row.label}</td>
                  <td className="py-2 px-3 text-[#059669] font-semibold">{row.value}</td>
                  <td className="py-2 px-3 text-[#2563EB]">{row.protocol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] font-mono-code text-[#64748B]">
            GOVERNANCE: 100% ROOT CODE TRANSFER TO CLIENT REPOSITORY
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn-institutional-secondary text-xs cursor-pointer"
          >
            Close Spec
          </button>
        </div>
      </div>
    </div>
  );
}
