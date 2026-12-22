'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Mail, Phone, MapPin, X, ShieldCheck, FileText, Copy, ChevronDown, ExternalLink } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { PRIVACY_POLICY, TERMS_OF_SERVICE } from '@/data/legal';



export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);
  const [copyStatus, setCopyStatus] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Unable to copy automatically. Select the email address to copy it manually.');
    }
  };

  // Close modal on Escape key & lock background scroll when modal is open
  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  const currentDoc = activeModal === 'privacy' ? PRIVACY_POLICY : TERMS_OF_SERVICE;

  return (
    <footer id="contact" className="bg-[#0b121e] text-slate-300 pt-14 pb-8 sm:pt-20 sm:pb-12 border-t border-slate-800 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 pb-12 border-b border-slate-800/80">
          <div>
            <div className="block w-full max-w-[280px]">
              <Image
                src="/assets/brand/aplus-computer-recycle/aplus-evolution-footer.svg"
                alt="A+ Computer Recycle Olympia"
                width={240}
                height={42}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Get in Touch</h3>
            <div className="space-y-3 text-sm sm:text-base">
              <a
                href={BUSINESS.phoneTel}
                className="flex min-h-11 items-center justify-center gap-2 px-3 py-3 rounded-xl bg-[#109848] hover:bg-[#0e803d] text-white font-semibold text-center focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <Phone className="w-5 h-5 shrink-0" />
                Call {BUSINESS.phoneDisplay}
              </a>
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 px-3 py-3 rounded-xl border border-emerald-500 text-white font-semibold text-center hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-emerald-400 [&::-webkit-details-marker]:hidden">
                  <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                  Email A+ Computers
                  <ChevronDown className="w-4 h-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>

                <div className="mt-2 space-y-1 rounded-xl border border-slate-700 p-2">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BUSINESS.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-2 text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    Compose in Gmail
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={BUSINESS.emailMailto}
                    className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    Open my email app
                  </a>
                </div>
              </details>

              <div className="flex items-center gap-1">
                <p className="min-w-0 select-text break-all text-slate-300">
                  {BUSINESS.email}
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p role="status" aria-live="polite" className="text-xs text-slate-300">
                {copyStatus}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white mb-4">Location &amp; Hours</h3>
            <p className="flex items-start gap-2.5 text-sm sm:text-base mb-4">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{BUSINESS.fullAddress}</span>
            </p>
            <p className="text-sm sm:text-base">{BUSINESS.hoursDisplay}</p>
            <p className="text-sm text-slate-400 mt-1">Saturday &ndash; Monday: Closed</p>
          </div>
        </div>

        {/* Bottom Bar: Interactive Modal Triggers for Privacy & Terms */}
        <div className="pt-8 flex flex-col items-start lg:flex-row lg:items-center lg:justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-6">
            <a
              href="/privacy"
              onClick={(event) => {
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setActiveModal('privacy');
              }}
              className="hover:text-white underline underline-offset-4 transition py-1.5 cursor-pointer"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(event) => {
                if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                setActiveModal('terms');
              }}
              className="hover:text-white underline underline-offset-4 transition py-1.5 cursor-pointer"
            >
              Terms of Service
            </a>
          </div>

          <p>&copy; 2026 {BUSINESS.shortName}. All rights reserved.</p>
        </div>
      </div>

      {/* Best-Practice Accessible Single-Page Modal for Privacy & Terms */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-xs"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/70">
              <div className="flex items-center gap-2.5">
                {activeModal === 'privacy' ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <FileText className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
                <h2 id="legal-modal-title" className="text-lg sm:text-xl font-bold text-white">
                  {currentDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-sm sm:text-base leading-relaxed text-slate-300">
              <p className="text-xs font-medium text-emerald-400 uppercase tracking-wider">
                Effective Date: {currentDoc.effectiveDate} &bull; {BUSINESS.name}
              </p>
              {currentDoc.sections.map((section, idx) => (
                <div key={idx} className="space-y-1.5">
                  <h3 className="font-bold text-white text-base">
                    {section.heading}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer with Switcher & Close Button */}
            <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setActiveModal(activeModal === 'privacy' ? 'terms' : 'privacy')}
                className="text-xs sm:text-sm text-emerald-400 hover:text-emerald-300 underline underline-offset-4 cursor-pointer"
              >
                View {activeModal === 'privacy' ? 'Terms of Service' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-6 py-2.5 rounded-xl bg-[#109848] hover:bg-[#0e803d] text-white font-bold text-sm transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
