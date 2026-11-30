import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { marketingPages } from '../content/seo/pages';
import { Eyebrow } from '../components/ui/Eyebrow';
import { TriangleMotif } from '../components/ui/TriangleMotif';
import { HomePageSchema, WebsiteSchema } from '../components/SEOSchemas';

// Lazy load sections below the fold
const ThreeStreamsSection = React.lazy(() => import('../components/ThreeStreamsSection'));
const ImpactMetricsSection = React.lazy(() => import('../components/ImpactMetricsSection'));
const FeaturedStoriesSection = React.lazy(() => import('../components/FeaturedStoriesSection'));

export default function Home() {
  return (
    <>
      <SEO
        title={marketingPages['/'].title}
        description={marketingPages['/'].description}
        url="https://pthfndr.org/"
      />
      <HomePageSchema />
      <WebsiteSchema />
      
      {/* HERO SECTION */}
      <section aria-labelledby="hero-heading" className="relative bg-pth-warm pt-20 pb-24 lg:pt-28 lg:pb-32 overflow-hidden">
        {/* Motif: oversized outlined triangles echoing the logo */}
        <TriangleMotif className="pointer-events-none absolute -top-10 -right-16 w-[380px] lg:w-[560px] text-pth-cyan/15" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <Eyebrow tone="cyan" className="mb-6">For young people aged 16–24</Eyebrow>
              <h1
                id="hero-heading"
                className="font-heading font-extrabold tracking-tight text-pth-navy text-balance text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.95] mb-8"
              >
                Build real experience.{' '}
                <span className="text-pth-cyan">Learn to lead.</span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-600 font-medium max-w-xl mb-10">
                Build your skills through work experience or take responsibility on a real project with the PthFndR Leadership Academy.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/for-young-people"
                  className="inline-flex items-center gap-2 bg-pth-green text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#4ea858] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  Explore work experience <ArrowRight size={20} aria-hidden="true" />
                </Link>
                <Link
                  to="/programmes/leadership-academy"
                  className="inline-flex items-center gap-2 border-2 border-pth-navy text-pth-navy px-8 py-4 rounded-xl font-bold text-lg hover:bg-pth-navy hover:text-white transition-all"
                >
                  Explore the Leadership Academy
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              {/* Offset colour block behind the image */}
              <div className="absolute -bottom-5 -right-5 w-full h-full rounded-3xl bg-pth-green/20" aria-hidden="true"></div>
              <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-slate-200">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
                  srcSet="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&q=70 600w, https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80 1200w"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  alt="People collaborating on a project around a table"
                  width="1200"
                  height="1500"
                  className="absolute inset-0 w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Work experience and youth leadership" className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-2xl bg-slate-50 p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">Work Experience</h2>
          <p className="my-4 text-slate-700">Take on a short brief from an employer, get feedback and build examples you can use in applications and interviews.</p>
          <Link to="/for-young-people" className="font-bold text-pth-navy underline underline-offset-4">See how employer projects work</Link>
        </div>
        <div className="rounded-2xl bg-slate-50 p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">Youth Leadership</h2>
          <p className="my-4 text-slate-700">Practise leading yourself and others, then take responsibility on a real project. Register interest for the planned April 2027 Academy intake.</p>
          <a href="/programmes/leadership-academy#register" className="font-bold text-pth-navy underline underline-offset-4">Register interest in the Academy</a>
        </div>
      </section>

      <section aria-label="About Pathfinder Educational Limited" className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-pth-navy text-xl mb-3">PthFndR — Pathfinder Educational Limited</h2>
          <p className="text-slate-600 leading-relaxed max-w-4xl">
            PthFndR is the employability brand of Pathfinder Educational Limited, a Manchester-based company helping young people build practical skills, gain experience and progress towards meaningful work.{' '}
            <Link to="/about" className="font-semibold text-pth-navy underline underline-offset-4">About our company</Link>.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="h-40 flex items-center justify-center text-slate-400">Loading...</div>}>
        <ThreeStreamsSection />
        <ImpactMetricsSection />
        <FeaturedStoriesSection />
      </Suspense>
    </>
  );
}
