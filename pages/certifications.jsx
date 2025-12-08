import React from 'react';
import dynamic from 'next/dynamic';

const CertificatesSection = dynamic(() => import('../components/CertificatesSection'), { ssr: false });

export default function CertificationsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#071023] to-[#0f172a]">
      <CertificatesSection />
    </main>
  );
}
