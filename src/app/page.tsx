'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t, language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState<Record<string, boolean>>({});
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      key: 'industrial',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80',
      title: 'APLICANDO UNA MENTALIDAD LIDERADA POR INGENIERÍA EN',
      highlight: 'PROYECTOS INDUSTRIALES',
      titleEnd: '',
      description: 'Con 140 años de experiencia, transformamos ideas complejas en realidades industriales que impulsan el progreso global.',
      button: 'Conozca más sobre nuestros mercados industriales'
    },
    {
      key: 'building',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80',
      title: 'CONSTRUYENDO EL FUTURO DE',
      highlight: 'EDIFICACIONES',
      titleEnd: 'COMERCIALES Y RESIDENCIALES',
      description: 'Kiewit transforma visiones arquitectónicas en estructuras icónicas que definen el horizonte de las ciudades.',
      button: 'Explorar proyectos de edificación'
    },
    {
      key: 'marine',
      image: 'https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=1920&q=80',
      title: 'INNOVACIÓN EN',
      highlight: 'PROYECTOS MARINOS',
      titleEnd: 'Y PORTUARIOS',
      description: 'Especialistas en infraestructura marítima de clase mundial, desde muelles hasta terminales portuarias.',
      button: 'Descubra nuestras soluciones marinas'
    },
    {
      key: 'mining',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80',
      title: 'EXTRAYENDO VALOR EN',
      highlight: 'PROYECTOS MINEROS',
      titleEnd: 'SOSTENIBLES',
      description: 'Soluciones integrales para la industria minera con enfoque en seguridad, eficiencia y sostenibilidad.',
      button: 'Ver proyectos mineros'
    },
    {
      key: 'oilGasChemical',
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1920&q=80',
      title: 'ENERGÍA DEL FUTURO:',
      highlight: 'PETRÓLEO, GAS Y QUÍMICA',
      titleEnd: '',
      description: 'Infraestructura energética de última generación para un mundo en constante evolución.',
      button: 'Explorar soluciones energéticas'
    },
    {
      key: 'power',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80',
      title: 'GENERANDO',
      highlight: 'ENERGÍA LIMPIA',
      titleEnd: 'PARA EL MAÑANA',
      description: 'Proyectos de generación de energía renovable y convencional que iluminan el futuro.',
      button: 'Conozca nuestros proyectos de energía'
    },
    {
      key: 'transportation',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&q=80',
      title: 'CONECTANDO COMUNIDADES CON',
      highlight: 'INFRAESTRUCTURA DE TRANSPORTE',
      titleEnd: '',
      description: 'Carreteras, puentes, túneles y sistemas de tránsito que mantienen al mundo en movimiento.',
      button: 'Ver proyectos de transporte'
    },
    {
      key: 'water',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1920&q=80',
      title: 'GESTIONANDO EL RECURSO MÁS VITAL:',
      highlight: 'AGUA',
      titleEnd: '',
      description: 'Infraestructura hídrica innovadora para tratamiento, distribución y conservación del agua.',
      button: 'Descubra proyectos de agua'
    }
  ];

  // Back to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 8);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const elements = document.querySelectorAll('.observe-animation');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageLoad = (id: string) => {
    setImagesLoaded(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Floating with transparency */}
      <header className="absolute top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#000229]/80 text-white">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Improved Kiewit Logo */}
          <div className="bg-white px-8 py-4 cursor-pointer rounded-sm" onClick={() => scrollToSection('hero')}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border-4 border-[#000229] flex items-center justify-center bg-white relative">
                <div className="absolute inset-0 rounded-full border-2 border-[#000229] m-1"></div>
                <span className="text-[#000229] font-black text-sm tracking-tighter">K</span>
              </div>
              <span className="text-[#000229] font-black text-3xl tracking-tight">Kiewit</span>
            </div>
          </div>

          {/* Search Bar - Hidden on mobile */}
          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder={t('search')}
                className="w-full px-4 py-2 rounded-md bg-gray-200 text-gray-800 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#000229]"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Language Selector & Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="hidden md:flex items-center gap-2 px-4 py-2 border border-gray-600 rounded-md hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{t('language')}</span>
            </button>

            {/* Hamburger Menu Button */}
            <button
              className="p-2 hover:bg-gray-800 rounded transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="space-y-1.5">
                <div className={`w-8 h-0.5 bg-white transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                <div className={`w-8 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`w-8 h-0.5 bg-white transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Menu */}
      <div className={`fixed inset-y-0 right-0 w-80 bg-[#222221] text-white z-50 transform transition-transform duration-300 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">{t('menu')}</h2>
            <button onClick={() => setMobileMenuOpen(false)} className="text-3xl">&times;</button>
          </div>

          <nav className="space-y-4">
            <div>
              <h3 className="text-[#000229] font-bold mb-3">{t('navigate')}</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('hero')} className="hover:text-[#000229] transition-colors">{t('home')}</button></li>
                <li><button onClick={() => scrollToSection('markets')} className="hover:text-[#000229] transition-colors">{t('markets')}</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-[#000229] transition-colors">{t('about')}</button></li>
                <li><button onClick={() => scrollToSection('careers')} className="hover:text-[#000229] transition-colors">{t('careers')}</button></li>
                <li><button onClick={() => scrollToSection('work')} className="hover:text-[#000229] transition-colors">{t('work')}</button></li>
                <li><button onClick={() => scrollToSection('story')} className="hover:text-[#000229] transition-colors">{t('story')}</button></li>
                <li><button onClick={() => scrollToSection('newsroom')} className="hover:text-[#000229] transition-colors">{t('newsroom')}</button></li>
              </ul>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <h3 className="text-[#000229] font-bold mb-3">{t('quickLinks')}</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('contactUs')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('locations')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('sustainability')}</a></li>
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {/* Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Hero Section - Carousel */}
      <section id="hero" className="relative h-screen flex items-center bg-cover bg-center transition-all duration-1000">
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{ backgroundImage: `url('${carouselSlides[currentSlide].image}')` }}
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-7xl mx-auto px-6 text-white z-10">
          <h1 className="text-6xl font-bold mb-6 animate-fade-in">
            {carouselSlides[currentSlide].title}<br />
            <span className="font-black">{carouselSlides[currentSlide].highlight}</span> {carouselSlides[currentSlide].titleEnd}
          </h1>
          <p className="text-xl mb-8 max-w-3xl">
            {carouselSlides[currentSlide].description}
          </p>
          <button className="bg-white text-[#000229] px-8 py-4 font-semibold hover:bg-[#D9D9D9] transition-all transform hover:scale-105">
            {carouselSlides[currentSlide].button}
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {carouselSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/50 w-3'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Market Navigation Tabs */}
      <nav id="markets" className="bg-[#000229] border-t-4 border-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8 overflow-x-auto scrollbar-hide">
            {[
              { key: 'building', label: t('building') },
              { key: 'industrial', label: t('industrial') },
              { key: 'marine', label: t('marine') },
              { key: 'mining', label: t('mining') },
              { key: 'oilGasChemical', label: t('oilGasChemical') },
              { key: 'power', label: t('power') },
              { key: 'transportation', label: t('transportation') },
              { key: 'water', label: t('water') }
            ].map((market, index) => (
              <button
                key={market.key}
                onClick={() => {
                  const slideIndex = carouselSlides.findIndex(s => s.key === market.key);
                  setCurrentSlide(slideIndex);
                  scrollToSection('hero');
                }}
                className={`py-4 transition-all whitespace-nowrap border-b-2 transform hover:scale-105 ${
                  currentSlide === index
                    ? 'text-white border-white'
                    : 'text-[#D9D9D9] border-transparent hover:text-white hover:border-white'
                }`}
              >
                {market.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* About Section with Stats */}
      <section id="about" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-in-left">
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {t('aboutDescription')}
              </p>
              <p className="text-lg font-semibold mb-8">{t('learnMoreAbout')}</p>
              <div className="flex gap-4">
                <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105">
                  {t('engineering')}
                </button>
                <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105">
                  {t('construction')}
                </button>
              </div>
            </div>

            <div className="space-y-8 animate-slide-in-right">
              <div className="border-l-4 border-[#000229] pl-6 transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-gray-800 mb-2">$16.8<span className="text-3xl">billion</span></div>
                <div className="text-gray-600">{t('revenue')}</div>
              </div>
              <div className="border-l-4 border-[#000229] pl-6 transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-gray-800 mb-2">31,800</div>
                <div className="text-gray-600">{t('employees')}</div>
              </div>
              <div className="border-l-4 border-[#000229] pl-6 transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-gray-800 mb-2">#3</div>
                <div className="text-gray-600">{t('ranking')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials & Logos Section */}
      <section className="py-20 bg-white observe-animation opacity-0">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">{t('trustedByTitle')}</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            {t('trustedByDescription')}
          </p>

          {/* Client Logos */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 items-center justify-items-center">
            {[
              { name: 'U.S. Department of Defense', logo: 'DOD' },
              { name: 'NASA', logo: 'NASA' },
              { name: 'Shell', logo: 'Shell' },
              { name: 'Chevron', logo: 'Chevron' },
              { name: 'ConocoPhillips', logo: 'Conoco' },
              { name: 'BP', logo: 'BP' },
              { name: 'ExxonMobil', logo: 'Exxon' },
              { name: 'Metro Transit', logo: 'Metro' },
            ].map((client, idx) => (
              <div
                key={idx}
                className="w-32 h-20 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-[#000229] hover:shadow-lg transition-all duration-300 transform hover:scale-110 cursor-pointer group"
              >
                <span className="text-gray-600 font-bold text-sm group-hover:text-white transition-colors">
                  {client.logo}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: t('testimonial1'),
                author: t('testimonial1Author'),
                position: t('testimonial1Position'),
                company: t('testimonial1Company')
              },
              {
                quote: t('testimonial2'),
                author: t('testimonial2Author'),
                position: t('testimonial2Position'),
                company: t('testimonial2Company')
              }
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-lg border-l-4 border-[#000229] hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="mb-6">
                  <svg className="w-10 h-10 text-[#000229] opacity-50" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
                <p className="text-gray-700 text-lg mb-6 italic">{testimonial.quote}</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.author}</p>
                  <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  <p className="text-[#000229] text-sm font-semibold">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working at Kiewit */}
      <section id="careers" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('workingAtKiewit')}</h2>

          <div className="mb-12 relative h-96 bg-gray-200 rounded-lg overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
              alt="Working at Kiewit"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors duration-300">
              <div className="bg-[#000229] w-20 h-20 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1A1B3E] transition-all transform hover:scale-110 shadow-lg">
                <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </div>
            </div>
          </div>

          <p className="text-center text-lg text-gray-700 mb-8 max-w-4xl mx-auto">
            {t('careersDescription')}
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105 hover:shadow-lg">
              {t('staffOpportunities')}
            </button>
            <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105 hover:shadow-lg">
              {t('craftOpportunities')}
            </button>
            <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105 hover:shadow-lg">
              {t('internshipOpportunities')}
            </button>
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section id="work" className="py-20 bg-gray-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('ourWork')}</h2>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "MILITARY OCEAN TERMINAL CONCORD (MOTCO) PIER 2 REPLACEMENT",
                location: "Concord, California",
                image: "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?w=600&q=80"
              },
              {
                title: "KIEWIT LUMINARIUM",
                location: "Omaha, Nebraska",
                image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
              },
              {
                title: "FIELDS POINT LNG FACILITY",
                location: "Providence, Rhode Island",
                image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=80"
              },
              {
                title: "OFFUTT AFB HOUSING PRIVATIZATION",
                location: "Bellevue, Nebraska",
                image: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?w=600&q=80"
              },
              {
                title: "WILLAMETTE RIVER TRANSIT BRIDGE",
                location: "Portland, Oregon",
                image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"
              },
              {
                title: "NORTHWEST EXTENSION PHASE II LIGHT RAIL EXTENSION",
                location: "Phoenix, Arizona",
                image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80"
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className="relative h-80 rounded-lg overflow-hidden group cursor-pointer transform hover:-translate-y-2 transition-all duration-300 shadow-md hover:shadow-2xl observe-animation opacity-0"
              >
                {/* Loading Skeleton */}
                {!imagesLoaded[`project-${idx}`] && (
                  <div className="absolute inset-0 bg-gray-200 animate-pulse">
                    <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                    </div>
                  </div>
                )}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onLoad={() => handleImageLoad(`project-${idx}`)}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-[#000229]/90 group-hover:via-black/60 transition-all duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white font-bold text-lg mb-2 transform group-hover:translate-x-2 transition-transform duration-300">{project.title}</h3>
                  <p className="text-gray-300 group-hover:text-white transform group-hover:translate-x-2 transition-all duration-300">{project.location}</p>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white text-sm border-b-2 border-white pb-1">View Project →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105 hover:shadow-lg">
              {t('seeMoreWork')}
            </button>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="py-20 bg-[#222221] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-8">{t('ourStory')}</h2>
          <p className="text-center text-lg mb-12 max-w-3xl mx-auto">
            {t('storyDescription')}
          </p>
        </div>
      </section>

      {/* From the Newsroom */}
      <section id="newsroom" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">{t('fromNewsroom')}</h2>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[
              {
                title: "ENERGY NORTHWEST SELECTS DESIGN BUILDER FOR CASCADE ADVANCED ENERGY FACILITY",
                excerpt: "Richland, Wash.— One week after announcing the official name and concept renderings of the anticipated first-ever small modular reactor (SMR) ...",
                image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80"
              },
              {
                title: "¿QUIÉN CONSTRUIRÁ EL MAÑANA?",
                excerpt: "La industria de la construcción se enfrenta a un cambio generacional. Kiewit está invirtiendo mucho en capacitación práctica y carreras ...",
                image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&q=80"
              },
              {
                title: "WHO WILL BUILD TOMORROW?",
                excerpt: "The construction industry is facing a generational shift. Kiewit is investing heavily in hands-on training and long-term careers to close ...",
                image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80"
              },
            ].map((article, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group observe-animation opacity-0"
              >
                <div className="overflow-hidden relative">
                  {!imagesLoaded[`news-${idx}`] && (
                    <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                  )}
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    onLoad={() => handleImageLoad(`news-${idx}`)}
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-gray-800 group-hover:text-[#000229] transition-colors">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <span className="text-[#000229] font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">Read More →</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-[#000229] text-black px-8 py-3 font-semibold hover:bg-[#1A1B3E] transition-all transform hover:scale-105 hover:shadow-lg">
              {t('seeMoreNews')}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#000229] text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-bold mb-4 border-b-2 border-[#000229] pb-2 inline-block">{t('corporate')}</h3>
              <ul className="space-y-2 mt-4">
                <li><Link href="/" className="hover:text-[#000229] transition-colors">{t('home')}</Link></li>
                <li><Link href="/about" className="hover:text-[#000229] transition-colors">{t('about')}</Link></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('locations')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('newsroom')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('businessWithUs')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('sustainability')}</a></li>
                <li><Link href="/contact" className="hover:text-[#000229] transition-colors">{t('contactUs')}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 border-b-2 border-[#000229] pb-2 inline-block">{t('markets')}</h3>
              <ul className="space-y-2 mt-4">
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('building')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('industrial')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('marine')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('mining')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('oilGasChemical')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('power')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('transportation')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('water')}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 border-b-2 border-[#000229] pb-2 inline-block">{t('services')}</h3>
              <ul className="space-y-2 mt-4">
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('nuclearSolutions')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('engineering')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('construction')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('procurement')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('foundations')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('development')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('equipment')}</a></li>
                <li><a href="#" className="hover:text-[#000229] transition-colors">{t('technology')}</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 border-b-2 border-[#000229] pb-2 inline-block">{t('careers')}</h3>
              <ul className="space-y-2 mt-4">
                <li><Link href="/careers" className="hover:text-[#000229] transition-colors">{t('professionals')}</Link></li>
                <li><Link href="/careers" className="hover:text-[#000229] transition-colors">{t('entryLevel')}</Link></li>
                <li><Link href="/careers" className="hover:text-[#000229] transition-colors">{t('internships')}</Link></li>
                <li><Link href="/careers" className="hover:text-[#000229] transition-colors">{t('skilledCraft')}</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-400">
                {t('copyright')}
              </div>
              <div className="flex items-center gap-4">
                <div className="border-2 border-white px-4 py-2 text-sm font-bold hover:bg-white hover:text-[#222221] transition-colors cursor-pointer">{t('since')}</div>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[#000229] transition-all transform hover:scale-110">
                    <span className="text-black font-bold">f</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[#000229] transition-all transform hover:scale-110">
                    <span className="text-black font-bold">X</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[#000229] transition-all transform hover:scale-110">
                    <span className="text-black font-bold">in</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[#000229] transition-all transform hover:scale-110">
                    <span className="text-black font-bold">YT</span>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[#000229] transition-all transform hover:scale-110">
                    <span className="text-black font-bold">IG</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 bg-[#000229] text-black p-4 rounded-full shadow-lg hover:bg-[#1A1B3E] transition-all transform hover:scale-110 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
