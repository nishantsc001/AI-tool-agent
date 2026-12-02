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
        className="fixed inset-0 bg-black/85 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#0D0F12] border border-[#232730] shadow-2xl p-6 sm:p-8 z-10 font-sans">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#232730]">
          <div className="flex items-center gap-2 font-mono-code text-xs text-[#60A5FA]">
            <Code2 className="w-4 h-4" />
            <span>
              SPEC CONTRACT DOSSIER: [{spec.code}] // {spec.title}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 border border-[#232730] text-[#9CA3AF] hover:text-[#F3F4F6] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contract Metadata */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[#6B7280]">
          <div>
            FILE: <span className="text-[#E5E7EB]">{spec.interfaceContract.filename}</span>
          </div>
          <div className="flex items-center gap-2">
            <span>LANGUAGE: TYPESCRIPT 5.X</span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-2 py-0.5 border border-[#232730] hover:border-zinc-500 text-[11px] text-[#9CA3AF] hover:text-white flex items-center gap-1"
            >
              {copied ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>
        </div>

        {/* Code Snippet */}
        <div className="mt-3 p-4 bg-[#14171D] border border-[#232730] overflow-x-auto">
          <pre className="font-mono-code text-xs text-[#E5E7EB] leading-relaxed">
            <code>{spec.interfaceContract.code}</code>
          </pre>
        </div>

        {/* Specifications Matrix in Modal */}
        <div className="mt-4 border border-[#232730] overflow-hidden">
          <table className="w-full text-left font-mono-code text-[11px]">
            <tbody className="divide-y divide-[#232730]">
              {spec.specifications.map((row, idx) => (
                <tr key={idx} className="bg-[#101318]">
                  <td className="py-2 px-3 text-[#9CA3AF]">{row.label}</td>
                  <td className="py-2 px-3 text-[#34D399] font-medium">{row.value}</td>
                  <td className="py-2 px-3 text-[#60A5FA]">{row.protocol}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="mt-6 pt-4 border-t border-[#232730] flex items-center justify-between">
          <span className="text-[11px] font-mono-code text-[#6B7280]">
            GOVERNANCE: 100% ROOT CODE TRANSFER TO CLIENT REPOSITORY
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn-institutional-secondary text-xs"
          >
            Close Spec
          </button>
        </div>
      </div>
    </div>
  );
}
