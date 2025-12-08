import React, { useEffect, useMemo, useRef, useState } from 'react';
import certificatesData, { Certificate } from '../data/certificates';
import CertificateCard from './CertificateCard';
import CertificateModal from './CertificateModal';
import CertificateFilters from './CertificateFilters';

function parseIssueDate(dateStr?: string) {
  if (!dateStr) return 0;
  // try parsing formats like 'Oct 2025' or 'Nov 2025'
  const tryStr = '1 ' + dateStr; // '1 Oct 2025' so Date can parse
  const d = new Date(tryStr);
  if (!isNaN(d.getTime())) return d.getTime();
  const fallback = Date.parse(dateStr);
  return isNaN(fallback) ? 0 : fallback;
}

export default function CertificatesSection() {
  const [category, setCategory] = useState<string>('All');
  const [sort, setSort] = useState<string>('newest');
  const [search, setSearch] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    let arr = [...certificatesData];
    if (category && category !== 'All') arr = arr.filter((c) => c.category === category);
    if (search) {
      const q = search.toLowerCase();
      arr = arr.filter((c) => c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q));
    }

    if (sort === 'newest') {
      arr.sort((a, b) => parseIssueDate(b.issueDate) - parseIssueDate(a.issueDate));
    } else if (sort === 'oldest') {
      arr.sort((a, b) => parseIssueDate(a.issueDate) - parseIssueDate(b.issueDate));
    } else if (sort === 'title') {
      arr.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'issuer') {
      arr.sort((a, b) => a.issuer.localeCompare(b.issuer));
    }

    return arr;
  }, [category, sort, search]);

  const visible = filtered.slice(0, visibleCount);

  function handleLoadMore() {
    const prev = visibleCount;
    const next = Math.min(filtered.length, prev + 6);
    setVisibleCount(next);
    setTimeout(() => {
      containerRef.current?.scrollBy({ top: 160, behavior: 'smooth' });
    }, 80);
  }

  function handleMoreDetails(cert: Certificate) {
    setSelected(cert);
    setModalOpen(true);
  }

  useEffect(() => {
    setVisibleCount(6);
  }, [category, sort, search]);

  return (
    <section ref={containerRef} className="section py-16 relative overflow-hidden">
      {/* Background gradient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container relative z-10">
        <div className="section-header mb-12">
          <h2 className="section-title text-4xl">Certifications & Credentials</h2>
          <p className="section-subtitle text-lg">Professional certifications and achievements validating expertise</p>
        </div>

        <div className="mb-10">
          <CertificateFilters category={category} setCategory={setCategory} sort={sort} setSort={setSort} search={search} setSearch={setSearch} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {visible.map((cert, index) => (
            <CertificateCard key={cert.id} cert={cert} onMore={handleMoreDetails} index={index} />
          ))}
        </div>

        {visible.length < filtered.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_30px_-5px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              <span>Load more certificates</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-y-0.5 transition-transform"><polyline points="6,9 12,15 18,9"/></svg>
            </button>
          </div>
        )}
      </div>

      <CertificateModal open={modalOpen} cert={selected} onClose={() => setModalOpen(false)} />
    </section>
  );
}
