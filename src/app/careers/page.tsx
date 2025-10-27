'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function CareersPage() {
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
              <Link href="/about" className="hover:text-[#D9D9D9] transition-colors">{t('about')}</Link>
              <Link href="/careers" className="text-white border-b-2 border-white">{t('careers')}</Link>
              <Link href="/contact" className="hover:text-[#D9D9D9] transition-colors">{t('contact')}</Link>
            </nav>

            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="hidden md:flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">{t('language')}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-white text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t('buildCareer')}</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            {t('careerSubtitle')}
          </p>
          <button className="bg-[#000229] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105">
            {t('viewPositions')}
          </button>
        </div>
      </section>

      {/* Why Kiewit */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('whyKiewit')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t('careerGrowth'),
                icon: '📈',
                description: t('careerGrowthDesc')
              },
              {
                title: t('competitiveBenefits'),
                icon: '💼',
                description: t('benefitsDesc')
              },
              {
                title: t('meaningfulWork'),
                icon: '🏗️',
                description: t('meaningfulWorkDesc')
              },
              {
                title: t('safetyCulture'),
                icon: '🛡️',
                description: t('safetyCultureDesc')
              },
              {
                title: t('diverseProjects'),
                icon: '🌎',
                description: t('diverseProjectsDesc')
              },
              {
                title: t('teamEnvironment'),
                icon: '👥',
                description: t('teamEnvironmentDesc')
              },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">{t('exploreOpportunities')}</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('exploreDesc')}
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                category: t('engineering'),
                positions: 147,
                description: 'Civil, mechanical, electrical, and structural engineering roles',
                color: 'bg-blue-500'
              },
              {
                category: 'Project Management',
                positions: 89,
                description: 'Lead complex construction and infrastructure projects',
                color: 'bg-green-500'
              },
              {
                category: 'Skilled Craft',
                positions: 312,
                description: 'Electricians, welders, operators, and craftspeople',
                color: 'bg-orange-500'
              },
              {
                category: 'Field Operations',
                positions: 201,
                description: 'Superintendents, foremen, and field engineers',
                color: 'bg-purple-500'
              },
              {
                category: t('internships'),
                positions: 45,
                description: 'Summer programs for college students and recent graduates',
                color: 'bg-yellow-500'
              },
              {
                category: 'Corporate',
                positions: 67,
                description: 'Finance, HR, IT, legal, and business development',
                color: 'bg-red-500'
              },
            ].map((job, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 cursor-pointer group">
                <div className={`h-2 ${job.color}`}></div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-[#000229] transition-colors">{job.category}</h3>
                  <p className="text-3xl font-bold text-[#000229] mb-3">{job.positions} <span className="text-sm text-gray-500">{t('openPositions')}</span></p>
                  <p className="text-gray-600 mb-4">{job.description}</p>
                  <button className="text-[#000229] font-semibold hover:underline">
                    {t('viewPositionsBtn')} →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[#222221] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">{t('benefitsPackage')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: t('healthWellness'), items: ['Medical, dental, vision', 'Mental health support', 'Fitness programs', 'Wellness initiatives'] },
              { title: t('financialSecurity'), items: ['Competitive salary', '401(k) with match', 'Profit sharing', 'Stock ownership'] },
              { title: t('timeOff'), items: ['Paid vacation', 'Holidays', 'Sick leave', 'Parental leave'] },
              { title: t('developmentTitle'), items: ['Tuition reimbursement', 'Training programs', 'Certifications', 'Career coaching'] },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-gray-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-4 text-[#000229]">{benefit.title}</h3>
                <ul className="space-y-2">
                  {benefit.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-[#000229] rounded-full"></div>
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#000229] to-[#1A1B3E]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">{t('readyToBuild')}</h2>
          <p className="text-xl mb-8 text-white/90">
            {t('readyDesc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#000229] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105">
              {t('searchJobs')}
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#000229] transition-colors transform hover:scale-105">
              {t('submitResume')}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000229] text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-6">
            <Link href="/" className="text-2xl font-bold text-white hover:text-[#D9D9D9] transition-colors">
              Kiewit Corporation
            </Link>
          </div>
          <div className="flex justify-center gap-6 mb-6">
            <Link href="/" className="hover:text-[#D9D9D9] transition-colors">{t('home')}</Link>
            <Link href="/about" className="hover:text-[#D9D9D9] transition-colors">{t('about')}</Link>
            <Link href="/careers" className="text-white border-b border-white">{t('careers')}</Link>
            <Link href="/contact" className="hover:text-[#D9D9D9] transition-colors">{t('contact')}</Link>
          </div>
          <p className="text-gray-400 text-sm">{t('copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
