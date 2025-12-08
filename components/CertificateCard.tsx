import Image from 'next/image';
import React, { useState } from 'react';
import type { Certificate } from '../data/certificates';
import { FaCloud, FaBrain, FaShieldAlt, FaCode, FaUsers, FaTrophy, FaExternalLinkAlt } from 'react-icons/fa';

interface Props {
  cert: Certificate;
  onMore: (c: Certificate) => void;
  index?: number;
}

export default function CertificateCard({ cert, onMore, index = 0 }: Props) {
  const { title, issuer, issueDate, expiryDate, category, credentialId, skills, logo, fileLinks } = cert;
  const [logoError, setLogoError] = useState(false);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Cloud & DevOps':
        return FaCloud;
      case 'AI & Data Science':
        return FaBrain;
      case 'Cybersecurity & Networking':
        return FaShieldAlt;
      case 'Software Development':
        return FaCode;
      case 'Business & Soft Skills':
        return FaUsers;
      case 'Achievements / Events':
        return FaTrophy;
      default:
        return null;
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Cloud & DevOps':
        return 'from-cyan-500/20 to-blue-500/20 border-cyan-400/40 text-cyan-300';
      case 'AI & Data Science':
        return 'from-purple-500/20 to-pink-500/20 border-purple-400/40 text-purple-300';
      case 'Cybersecurity & Networking':
        return 'from-green-500/20 to-emerald-500/20 border-green-400/40 text-green-300';
      case 'Software Development':
        return 'from-orange-500/20 to-yellow-500/20 border-orange-400/40 text-orange-300';
      case 'Business & Soft Skills':
        return 'from-rose-500/20 to-red-500/20 border-rose-400/40 text-rose-300';
      case 'Achievements / Events':
        return 'from-amber-500/20 to-yellow-500/20 border-amber-400/40 text-amber-300';
      default:
        return 'from-gray-500/20 to-slate-500/20 border-gray-400/40 text-gray-300';
    }
  };

  const CategoryIcon = getCategoryIcon(category as string);
  const categoryColorClass = getCategoryColor(category as string);

  const openCredential = () => {
    if (fileLinks?.pdf) return window.open(fileLinks.pdf, '_blank', 'noopener');
    if (fileLinks?.image) return window.open(fileLinks.image, '_blank', 'noopener');
    if (fileLinks?.externalUrl) return window.open(fileLinks.externalUrl, '_blank', 'noopener');
    return null;
  };

  return (
    <article 
      className="group relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all duration-500 ease-out hover:scale-[1.02] hover:border-cyan-500/50 hover:shadow-[0_20px_60px_-15px_rgba(0,212,255,0.3),0_10px_30px_-10px_rgba(124,58,237,0.2)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Gradient glow effect on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 to-purple-500/0 group-hover:from-cyan-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none" />
      
      {/* Category Badge - Top Left */}
      <div className="mb-4">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-full bg-gradient-to-r ${categoryColorClass} border backdrop-blur-sm`}>
          {CategoryIcon && <CategoryIcon size={11} aria-hidden />}
          <span>{category.split(' & ')[0]}</span>
        </span>
      </div>

      {/* Header: Logo + Title */}
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center overflow-hidden shadow-lg group-hover:shadow-cyan-500/20 transition-shadow duration-300">
          {logo && !logoError ? (
            <img 
              src={logo} 
              alt={`${issuer} logo`} 
              className="w-8 h-8 object-contain"
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className="text-white/80 font-bold text-sm">{(issuer || title).slice(0, 2).toUpperCase()}</span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-white font-semibold text-lg leading-snug mb-1 line-clamp-2 group-hover:text-cyan-100 transition-colors">{title}</h3>
          <p className="text-white/60 text-sm">{issuer}</p>
        </div>
      </div>

      {/* Date and Credential Info */}
      <div className="text-sm text-white/50 mb-4">
        <span>{issueDate}</span>
        {expiryDate && <span className="text-white/40"> • Expires {expiryDate}</span>}
        {credentialId && <div className="text-xs text-white/30 mt-1 font-mono">ID: {credentialId}</div>}
      </div>

      {/* Skills Tags */}
      {skills?.length ? (
        <div className="flex flex-wrap gap-1.5 mb-5">
          {skills.slice(0, 4).map((s) => (
            <span 
              key={s} 
              className="text-[10px] text-white/60 px-2 py-1 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-default"
            >
              {s}
            </span>
          ))}
          {skills.length > 4 && (
            <span className="text-[10px] text-white/40 px-2 py-1">+{skills.length - 4}</span>
          )}
        </div>
      ) : null}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={openCredential}
          aria-label={`View Credential for ${title}`}
          className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-semibold text-white px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-[1.02]"
        >
          <FaExternalLinkAlt size={10} />
          View Credential
        </button>
        <button
          onClick={() => onMore(cert)}
          aria-label={`More details for ${title}`}
          className="flex-1 text-xs font-medium text-white/70 px-4 py-2.5 rounded-xl border border-white/20 hover:border-cyan-400/50 hover:text-white hover:bg-white/5 transition-all duration-300"
        >
          Details
        </button>
      </div>
    </article>
  );
}
