import Image from 'next/image';
import React, { useEffect, useRef } from 'react';
import type { Certificate } from '../data/certificates';

interface Props {
  open: boolean;
  cert: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({ open, cert, onClose }: Props) {
  const modalRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    if (open) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();
    return () => prev?.focus && prev.focus();
  }, [open]);

  if (!open || !cert) return null;

  const { title, issuer, issueDate, expiryDate, category, credentialId, skills, description, fileLinks, logo } = cert;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop with blur */}
      <div 
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose} 
        aria-hidden 
      />

      {/* Modal Container */}
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className="relative bg-gradient-to-br from-white/[0.1] to-white/[0.02] backdrop-blur-2xl max-w-2xl w-full rounded-3xl p-8 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.5)] border border-white/10 animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Close button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition-all" 
          aria-label="Close certificate dialog"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>

        {/* Header */}
        <div className="flex items-start gap-5 mb-6">
          {logo && (
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center flex-shrink-0 shadow-xl">
              <Image src={logo} alt={`${issuer} logo`} width={64} height={64} className="object-contain" />
            </div>
          )}

          <div className="flex-1 min-w-0 pt-1">
            <h2 className="text-white font-bold text-2xl mb-2 leading-tight">{title}</h2>
            <p className="text-white/60 text-base mb-3">{issuer}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[11px] font-medium text-cyan-300 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30">{category}</span>
              <span className="text-xs text-white/50">{issueDate}{expiryDate ? ` • Expires ${expiryDate}` : ''}</span>
            </div>
            {credentialId && <p className="text-xs text-white/30 mt-2 font-mono">Credential ID: {credentialId}</p>}
          </div>
        </div>

        {/* Description */}
        {description && <p className="text-white/70 mb-6 leading-relaxed text-sm">{description}</p>}

        {/* Skills */}
        {skills?.length ? (
          <div className="flex flex-wrap gap-2 mb-6">
            {skills.map((s) => (
              <span key={s} className="text-[11px] text-white/60 px-2.5 py-1 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">{s}</span>
            ))}
          </div>
        ) : null}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          {fileLinks?.pdf && (
            <a
              href={fileLinks.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-white px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300"
              aria-label={`Open PDF for ${title}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
              View PDF
            </a>
          )}
          {fileLinks?.image && (
            <a 
              href={fileLinks.image} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 text-xs font-medium text-white/70 px-4 py-2.5 rounded-xl border border-white/20 hover:border-cyan-400/50 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21,15 16,10 5,21"/></svg>
              Image
            </a>
          )}
          {fileLinks?.externalUrl && (
            <a 
              href={fileLinks.externalUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 text-xs font-medium text-white/70 px-4 py-2.5 rounded-xl border border-white/20 hover:border-cyan-400/50 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              External Link
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
