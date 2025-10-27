'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t, language, setLanguage } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t('thankYouMessage'));
    setFormData({ name: '', email: '', company: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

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
              <Link href="/careers" className="hover:text-[#D9D9D9] transition-colors">{t('careers')}</Link>
              <Link href="/contact" className="text-white border-b-2 border-white">{t('contact')}</Link>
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
      <section className="relative h-[300px] flex items-center bg-[#000229]">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{t('contactTitle')}</h1>
          <p className="text-xl">{t('contactSubtitle')}</p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">{t('sendMessage')}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('name')} *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('email')} *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('company')}</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('phone')}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('subject')} *</label>
                  <select
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent"
                  >
                    <option value="">{t('selectSubject')}</option>
                    <option value="general">{t('generalInquiry')}</option>
                    <option value="project">{t('projectConsultation')}</option>
                    <option value="partnership">{t('partnershipOpportunity')}</option>
                    <option value="careers">{t('careerInquiry')}</option>
                    <option value="media">{t('mediaRequest')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">{t('message')} *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A1B3E] focus:border-transparent resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#000229] text-black py-3 rounded-lg font-semibold hover:bg-[#1A1B3E] transition-colors transform hover:scale-105"
                >
                  {t('sendButton')}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">{t('getInTouch')}</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#000229] p-3 rounded-lg">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">Phone</h3>
                      <p className="text-gray-600">+1 (402) 342-2052</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#000229] p-3 rounded-lg">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">Email</h3>
                      <p className="text-gray-600">info@kiewit.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-[#000229] p-3 rounded-lg">
                      <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{t('headquarters')}</h3>
                      <p className="text-gray-600">Kiewit Plaza<br />3555 Farnam Street<br />Omaha, NE 68131</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Locations */}
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{t('officeLocations')}</h3>
                <div className="space-y-3">
                  {[
                    'Omaha, Nebraska (HQ)',
                    'Denver, Colorado',
                    'Fort Worth, Texas',
                    'Vancouver, BC',
                    'Calgary, AB',
                    'Phoenix, Arizona',
                  ].map((location, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-2 h-2 bg-[#000229] rounded-full"></div>
                      {location}
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
            <Link href="/careers" className="hover:text-[#D9D9D9] transition-colors">{t('careers')}</Link>
            <Link href="/contact" className="text-white border-b border-white">{t('contact')}</Link>
          </div>
          <p className="text-gray-400 text-sm">{t('copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
