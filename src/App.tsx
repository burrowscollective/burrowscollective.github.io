/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowUpRight, Instagram, Mail, Menu, X} from 'lucide-react';
import {GeometricMark} from './components/GeometricMark';

const STUDIO_EMAIL = 'info@burrowscollective.com';
const INSTAGRAM_HANDLE = '@burrowscollective';
const INSTAGRAM_URL = 'https://instagram.com/burrowscollective';

const HERO_IMAGE_URL = '/assets/aistudio/IMG_2419_bd4e972c.JPG';
const ETHOS_IMAGE_URL = '/assets/aistudio/IMG_0495_09eb37c6.jpg';

interface Discipline {
  number: string;
  variant: 'identity' | 'digital' | 'consulting' | 'editorial';
  title: string;
  description: string;
}

const DISCIPLINES: Discipline[] = [
  {
    number: '01',
    variant: 'identity',
    title: 'Planning & Feasibility Studies',
    description:
      'Site strategy, feasibility studies for site & space, zoning navigation, and municipal approvals that set a strong foundation. Before committing major capital or locking in a design direction, evaluating physical constraints, market and program fit, and regulatory realities gives clients clear data and a realistic path forward from day one.',
  },
  {
    number: '02',
    variant: 'digital',
    title: 'Architectural & Interior Design',
    description:
      "Cohesive commercial & residential building and interior design tailored to how people actually live, work, or gather, balancing natural flow, enduring materials, and practical buildability, while aligning with clients' goals and priorities.",
  },
  {
    number: '03',
    variant: 'consulting',
    title: "Project Management & Owner's Representation",
    description:
      "Schedule, budget, and coordination oversight that keeps moving parts aligned through construction. Client advocacy through collaboration with all project partners, acting as clients' dedicated representative from early planning through closeout—translating complex decisions, tracking milestones, and protecting the client's interests so they can remain focused on the big picture.",
  },
  {
    number: '04',
    variant: 'editorial',
    title: 'Furniture Specifications & Procurement',
    description:
      'Thoughtful furniture, fixture, and equipment curation—pairing lasting quality and cohesive design with practical budgets and realistic lead times. Procurement and delivery & installation coordination to keep projects running smoothly through move-in.',
  },
];

interface Principle {
  number: string;
  title: string;
  accentClass: string;
  description: string;
}

const GUIDING_PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: 'Creativity',
    accentClass: 'w-2.5 h-2.5 bg-[#D92B1E] rounded-full',
    description:
      'Resourceful, design-forward problem solving that translates each client’s vision and site constraints into purposeful, enduring environments.',
  },
  {
    number: '02',
    title: 'Collaboration',
    accentClass: 'w-2.5 h-2.5 bg-[#1546A0]',
    description:
      'Close coordination across owners, architects, engineers, and trade partners so every team member stays aligned and decisions move smoothly.',
  },
  {
    number: '03',
    title: 'Clarity',
    accentClass:
      'w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[10px] border-b-[#E5A912]',
    description:
      'Transparent communication, realistic budgeting, and disciplined schedules that replace guesswork with confidence from approvals to move-in day.',
  },
];

export default function App() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [ethosImgFailed, setEthosImgFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F3] text-[#0B0B0B] font-sans">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-[#141414] bg-[#F6F6F3] shrink-0">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="text-base md:text-lg font-bold uppercase tracking-[0.02em] text-[#0B0B0B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546A0]"
          >
            Burrows Collective
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A4A46]"
          >
            <a
              href="#disciplines"
              className="hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546A0]"
            >
              Disciplines
            </a>
            <a
              href="#ethos"
              className="hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546A0]"
            >
              Ethos
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-10 h-10 hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1546A0]"
            >
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0B0B0B] text-[#F6F6F3] hover:bg-[#D92B1E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546A0]"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#141414] text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-[#F6F6F3] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546A0]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#141414] px-6 py-4 flex flex-col gap-3 bg-[#F6F6F3]"
          >
            <a
              href="#disciplines"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-medium text-[#0B0B0B] border-b border-[#DEDED9] flex items-center justify-between"
            >
              <span>Core Disciplines</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#ethos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-medium text-[#0B0B0B] border-b border-[#DEDED9] flex items-center justify-between"
            >
              <span>Studio Ethos</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-medium text-[#0B0B0B] border-b border-[#DEDED9] flex items-center justify-between"
            >
              <span>Instagram ({INSTAGRAM_HANDLE})</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-[#0B0B0B] text-[#F6F6F3]"
            >
              <span>Email {STUDIO_EMAIL}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1 flex flex-col">
        {/* Page 1 — Hero Section: Asymmetric Bauhaus Architectural Grid */}
        <section className="min-h-[calc(100vh-4rem)] flex border-b border-[#141414]">
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 flex">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch w-full">
              {/* Left 7 Columns: Monumental Typography & Primary Statement */}
              <div className="lg:col-span-7 py-12 md:py-16 lg:py-20 lg:pr-12 lg:border-r lg:border-[#141414] flex flex-col justify-between gap-12">
                <div className="space-y-8">
                  {/* Unboxed Studio Kicker (Zero-Pill Discipline) */}
                  <div className="flex items-center gap-3 text-sm font-medium text-[#0B0B0B]">
                    <span
                      className="inline-block w-3 h-3 bg-[#D92B1E] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[#4A4A46]">Design &amp; Consulting Studio</span>
                  </div>

                  {/* Hero Display Headline */}
                  <h1
                    className="text-[clamp(2.5rem,4.5vw,4.25rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-[#0B0B0B] max-w-2xl"
                    style={{textWrap: 'balance'}}
                  >
                    Creative solutions through collaboration and clarity.
                  </h1>

                  {/* Concrete Positioning Statement */}
                  <p className="text-base md:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
                    <strong className="font-bold uppercase text-[#0B0B0B]">
                      Burrows Collective
                    </strong>{' '}
                    is a client-centered architectural &amp; interior design and consulting studio
                    that seamlessly guides clients across all facets of a project with personalized
                    service and clear communication regardless of the scope.
                  </p>

                  {/* Primary Action & Direct Studio Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <a
                      href={`mailto:${STUDIO_EMAIL}`}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-[#0B0B0B] text-[#F6F6F3] text-sm font-medium hover:bg-[#D92B1E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546A0]"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{STUDIO_EMAIL}</span>
                    </a>

                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-3.5 min-h-[44px] border border-[#141414] bg-transparent text-[#0B0B0B] text-sm font-medium hover:bg-[#D92B1E] hover:border-[#D92B1E] hover:text-[#F6F6F3] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546A0]"
                    >
                      <span>{INSTAGRAM_HANDLE}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Bauhaus Geometric Proportion Strip */}
                <div className="pt-8 border-t border-[#DEDED9] flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-4" aria-hidden="true">
                    <span className="w-5 h-5 rounded-full bg-[#D92B1E]" />
                    <span className="w-5 h-5 bg-[#1546A0]" />
                    <span className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[18px] border-b-[#E5A912]" />
                  </div>

                  <div className="flex items-center gap-3 text-xs text-[#4A4A46] tabular-nums">
                    <span>© Burrows Collective 2026</span>
                  </div>
                </div>
              </div>

              {/* Right 5 Columns: Architectural Still-Life Visual */}
              <div className="lg:col-span-5 flex flex-col border-t lg:border-t-0 border-[#141414]">
                <div className="relative flex-1 min-h-[380px] lg:min-h-[540px] bg-[#E8E7E1] overflow-hidden">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE_URL}
                      alt="Minimalist studio conference table with a sculptural primary-color geometric lamp in red, yellow, and blue"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center p-10 bg-[#EAE9E3] text-[#0B0B0B]">
                      <div className="flex items-end gap-5 mb-6" aria-hidden="true">
                        <div className="w-16 h-32 bg-[#0B0B0B]" />
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-[#D92B1E]" />
                          <div className="w-20 h-20 border-2 border-[#0B0B0B]" />
                        </div>
                      </div>
                      <p className="text-xs font-medium tracking-wide text-[#4A4A46]">
                        Burrows Collective · Architectural Study 01
                      </p>
                    </div>
                  )}
                </div>

                {/* Photo Credit Caption */}
                <div className="border-t border-[#141414] px-5 py-3.5 bg-[#F6F6F3] text-xs text-[#4A4A46]">
                  <p>Photography by Kate Burrows | Lamp designed by Alessandro Mendini for RAMUN</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Page 2 — Core Disciplines: Four-Column Bauhaus Practice Grid */}
        <section
          id="disciplines"
          aria-labelledby="disciplines-heading"
          className="border-b border-[#141414] bg-[#F6F6F3]"
        >
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-16 md:pt-20">
            {/* Section Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-12 md:pb-16">
              <div className="lg:col-span-6 space-y-3">
                <p className="flex items-center gap-3 text-xs md:text-sm font-medium text-[#4A4A46]">
                  <span
                    className="inline-block w-3 h-3 rounded-full bg-[#1546A0] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Practice Areas</span>
                </p>
                <h2
                  id="disciplines-heading"
                  className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#0B0B0B]"
                  style={{textWrap: 'balance'}}
                >
                  Core Disciplines
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pl-8">
                <p className="text-base md:text-lg text-[#4A4A46] leading-relaxed max-w-lg">
                  <strong className="font-bold uppercase text-[#0B0B0B]">
                    Burrows Collective
                  </strong>{' '}
                  is a versatile and agile studio offering full lifecycle delivery combining
                  creativity, collaboration, and clarity to move projects forward smoothly – from
                  initial approvals to move-in day.
                </p>
              </div>
            </div>

            {/* 4-Column Architectural Grid */}
            <div className="border-t border-[#141414] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#141414]">
              {DISCIPLINES.map((discipline, index) => (
                <article
                  key={discipline.number}
                  className={`flex flex-col justify-between p-6 md:p-8 min-h-[320px] ${
                    index % 2 === 1 ? 'sm:border-l sm:border-[#141414] lg:border-l-0' : ''
                  } ${
                    index >= 2 ? 'sm:border-t sm:border-[#141414] lg:border-t-0' : ''
                  }`}
                >
                  <div>
                    {/* Index & Bauhaus Geometric Mark */}
                    <div className="flex items-start justify-between gap-4">
                      <span className="text-xs md:text-sm font-medium text-[#4A4A46] tabular-nums">
                        {discipline.number}
                      </span>
                      <GeometricMark variant={discipline.variant} />
                    </div>

                    {/* Title & Description */}
                    <div className="mt-12 space-y-3">
                      <h3 className="text-lg md:text-xl font-semibold tracking-[-0.02em] text-[#0B0B0B]">
                        {discipline.title}
                      </h3>
                      <p className="text-sm text-[#4A4A46] leading-relaxed">
                        {discipline.description}
                      </p>
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="mt-12 flex items-center justify-end">
                    <a
                      href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                        `Inquiry: ${discipline.title}`,
                      )}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0B0B0B] hover:text-[#D92B1E] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1546A0]"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Guiding Principles Band */}
            <div className="border-t border-[#141414] grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-3 p-6 md:p-8 lg:border-r lg:border-[#141414] flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#4A4A46]">How We Work</p>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-[-0.025em] text-[#0B0B0B]">
                    Guiding Principles
                  </h3>
                </div>
                <p className="text-xs text-[#4A4A46] leading-relaxed">
                  Every project is anchored in fundamentals that guide decisions from initial
                  approvals through move-in day.
                </p>
              </div>

              <div className="lg:col-span-9 border-t lg:border-t-0 border-[#141414] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#141414]">
                {GUIDING_PRINCIPLES.map((principle) => (
                  <div key={principle.title} className="p-6 md:p-8 flex flex-col gap-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#4A4A46] tabular-nums">
                        {principle.number}
                      </span>
                      <span
                        className={`inline-block shrink-0 ${principle.accentClass}`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="space-y-2.5">
                      <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#0B0B0B]">
                        {principle.title}
                      </h4>
                      <p className="text-sm text-[#4A4A46] leading-relaxed">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Page 3 — Studio Ethos: 50/50 Bauhaus Architectural Split */}
        <section
          id="ethos"
          aria-labelledby="ethos-heading"
          className="border-b border-[#141414] bg-[#F6F6F3]"
        >
          <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left 6 Columns: Studio Atelier Photograph & Caption */}
              <div className="lg:col-span-6 lg:pr-8 pb-8 lg:pb-12 lg:border-r lg:border-[#141414] flex flex-col">
                <div className="relative flex-1 min-h-[360px] lg:min-h-[520px] bg-[#E8E7E1] overflow-hidden">
                  {!ethosImgFailed ? (
                    <img
                      src={ETHOS_IMAGE_URL}
                      alt="Architectural black-and-white photograph looking up at a concrete waffle slab ceiling and cylindrical structural column"
                      referrerPolicy="no-referrer"
                      onError={() => setEthosImgFailed(true)}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[360px] flex flex-col items-center justify-center p-10 bg-[#EAE9E3] text-[#0B0B0B]">
                      <div className="flex items-center gap-4 mb-5" aria-hidden="true">
                        <span className="w-10 h-10 border-2 border-[#0B0B0B]" />
                        <span className="w-10 h-10 rounded-full bg-[#1546A0]" />
                      </div>
                      <p className="text-xs font-medium tracking-wide text-[#4A4A46]">
                        Studio Atelier · West Michigan &amp; Beyond
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#141414] pt-3.5 flex items-center justify-between gap-4 text-xs text-[#4A4A46]">
                  <span>Photography by Kate Burrows</span>
                  <span className="tabular-nums font-medium text-[#0B0B0B]">03 / 03</span>
                </div>
              </div>

              {/* Right 6 Columns: Studio Ethos & Kate Burrows Experience */}
              <div className="lg:col-span-6 lg:pl-12 py-12 md:py-16 lg:py-20 border-t lg:border-t-0 border-[#141414] flex flex-col justify-between gap-12">
                <div className="space-y-6">
                  <p className="flex items-center gap-3 text-xs md:text-sm font-medium text-[#4A4A46]">
                    <span
                      className="inline-block w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[11px] border-b-[#E5A912] shrink-0"
                      aria-hidden="true"
                    />
                    <span>Studio Ethos</span>
                  </p>

                  <h2
                    id="ethos-heading"
                    className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-[-0.03em] leading-[1.06] text-[#0B0B0B] max-w-lg"
                    style={{textWrap: 'balance'}}
                  >
                    Client-centered advocacy. Clarity at every stage.
                  </h2>

                  <div className="space-y-4 text-base md:text-lg text-[#4A4A46] leading-relaxed max-w-xl">
                    <p>
                      Led by Kate Burrows,{' '}
                      <strong className="font-bold uppercase text-[#0B0B0B]">
                        Burrows Collective
                      </strong>{' '}
                      draws on 30 years of experience in planning, design, and project management
                      across West Michigan and beyond. We bring steady organization and real-world
                      practicality to every step, acting as your advocate from early ideas to
                      finished space so the result truly fits your goals.
                    </p>
                  </div>
                </div>

                {/* Three Bauhaus Ethos Pillars */}
                <div className="pt-8 border-t border-[#DEDED9] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div className="space-y-1.5">
                    <span
                      className="block w-3 h-3 rounded-full bg-[#D92B1E]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#0B0B0B] leading-snug">
                      30 Years Experience
                    </p>
                    <p className="text-xs text-[#4A4A46] leading-snug">
                      West Michigan &amp; beyond
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span
                      className="block w-3 h-3 bg-[#1546A0]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#0B0B0B] leading-snug">
                      Client Advocacy
                    </p>
                    <p className="text-xs text-[#4A4A46] leading-snug">
                      Guided at every step
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span
                      className="block w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[12px] border-b-[#E5A912]"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#0B0B0B] leading-snug">
                      Goal-Driven Outcomes
                    </p>
                    <p className="text-xs text-[#4A4A46] leading-snug">
                      Tailored built environments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Architectural Footer */}
      <footer className="bg-[#F6F6F3] shrink-0">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A4A46]">
          <div className="flex items-center gap-3">
            <span className="font-semibold uppercase tracking-[0.02em] text-[#0B0B0B]">
              Burrows Collective
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">© 2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap"
            >
              {STUDIO_EMAIL}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#0B0B0B] transition-colors duration-150 whitespace-nowrap"
            >
              <span>{INSTAGRAM_HANDLE}</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
