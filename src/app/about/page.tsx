'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t, language, setLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#000229] text-white sticky top-0 z-50 shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="bg-white px-8 py-4 cursor-pointer rounded-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-4 border-[#000229] flex items-center justify-center bg-white relative">
                <div className="absolute inset-0 rounded-full border-2 border-[#000229] m-1"></div>
                <span className="text-[#000229] font-black text-sm tracking-tighter">K</span>
              </div>
              <span className="text-[#000229] font-black text-3xl tracking-tight">Kiewit</span>
            </div>
          </Link>

          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6">
              <Link href="/" className="hover:text-[#D9D9D9] transition-colors">{t('home')}</Link>
              <Link href="/about" className="text-white border-b-2 border-white">{t('about')}</Link>
              <Link href="/careers" className="hover:text-[#D9D9D9] transition-colors">{t('careers')}</Link>
              <Link href="/contact" className="hover:text-[#D9D9D9] transition-colors">{t('contact')}</Link>
            </nav>

            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="hidden md:flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">{t('language')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{t('aboutKiewit')}</h1>
          <p className="text-xl max-w-2xl">{t('aboutSubtitle')}</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-[#000229]">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">{t('ourMission')}</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {t('missionText')}
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-[#000229]">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">{t('ourVision')}</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {t('visionText')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('ourHistory')}</h2>
          <div className="space-y-8">
            {[
              { year: '1884', event: 'Peter and Andrew Kiewit form a masonry contracting company in Omaha, Nebraska.' },
              { year: '1912', event: 'The company expands into heavy construction and infrastructure projects.' },
              { year: '1950s', event: 'Kiewit becomes a leader in dam construction and major civil engineering projects.' },
              { year: '1970s', event: 'Expansion into oil, gas, and industrial sectors.' },
              { year: '2000s', event: 'Growth in renewable energy and sustainable infrastructure projects.' },
              { year: '2024', event: '$16.8 billion in annual revenues, ranked #3 contractor in North America.' },
            ].map((milestone, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="bg-[#000229] text-black font-bold px-4 py-2 rounded-lg min-w-[100px] text-center">
                  {milestone.year}
                </div>
                <p className="text-gray-700 text-lg flex-1 pt-2">{milestone.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('ourValues')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('safetyFirst'),
                icon: '🛡️',
                description: t('safetyDesc')
              },
              {
                title: t('integrity'),
                icon: '⚖️',
                description: t('integrityDesc')
              },
              {
                title: t('excellence'),
                icon: '⭐',
                description: t('excellenceDesc')
              },
              {
                title: t('teamwork'),
                icon: '🤝',
                description: t('teamworkDesc')
              },
              {
                title: t('sustainabilityValue'),
                icon: '🌱',
                description: t('sustainabilityDesc')
              },
              {
                title: t('innovation'),
                icon: '💡',
                description: t('innovationDesc')
              },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#000229] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">{t('byTheNumbers')}</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '140+', label: t('yearsExcellence') },
              { number: '$16.8B', label: t('annualRevenue') },
              { number: '31,800', label: t('employees') },
              { number: '#3', label: t('topContractor') },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-[#D9D9D9]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000229] text-white py-12 border-t border-[#1A1B3E]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-6">
            <Link href="/" className="text-2xl font-bold text-white hover:text-[#D9D9D9] transition-colors">
              Kiewit Corporation
            </Link>
          </div>
          <div className="flex justify-center gap-6 mb-6">
            <Link href="/" className="hover:text-[#D9D9D9] transition-colors">{t('home')}</Link>
            <Link href="/about" className="text-white border-b border-white">{t('about')}</Link>
            <Link href="/careers" className="hover:text-[#D9D9D9] transition-colors">{t('careers')}</Link>
            <Link href="/contact" className="hover:text-[#D9D9D9] transition-colors">{t('contact')}</Link>
          </div>
          <p className="text-[#808194] text-sm">{t('copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
