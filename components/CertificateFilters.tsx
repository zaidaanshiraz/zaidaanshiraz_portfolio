import React from 'react';

const CATEGORY_OPTIONS = [
  'All',
  'Cloud & DevOps',
  'AI & Data Science',
  'Cybersecurity & Networking',
  'Software Development',
  'Business & Soft Skills',
  'Achievements / Events'
];

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'title', label: 'Title' },
  { value: 'issuer', label: 'Issuer' }
];

interface Props {
  category: string;
  setCategory: (v: string) => void;
  sort: string;
  setSort: (v: string) => void;
  search: string;
  setSearch: (v: string) => void;
}

export default function CertificateFilters({ category, setCategory, sort, setSort, search, setSearch }: Props) {
  return (
    <div className="w-full space-y-6">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {CATEGORY_OPTIONS.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              category === cat
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border border-cyan-400/50 text-white shadow-[0_0_20px_-5px_rgba(0,212,255,0.3)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Sort Options */}
      <div className="flex flex-wrap gap-2">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSort(opt.value)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              sort === opt.value
                ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border border-cyan-400/50 text-white shadow-[0_0_20px_-5px_rgba(0,212,255,0.3)]'
                : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
