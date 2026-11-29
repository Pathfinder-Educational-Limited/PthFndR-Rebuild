import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { CONTACT_EMAIL } from '../constants/contact';

const emailLink = (subject: string) => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export default function LeadershipAcademy() {
  return (
    <>
      <SEO
        title="Leadership Academy 2027–28 | PthFndR"
        description="Register interest in PthFndR’s Leadership Academy for 16–24-year-olds. Six weeks of practical leadership and a real project, followed by three to six months of support."
        url="https://pthfndr.org/programmes/leadership-academy"
      />
      <section className="bg-pth-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 font-semibold text-pth-navy">April 2027 to March 2028 · Expressions of interest open</p>
          <h1 className="max-w-4xl font-heading text-5xl font-extrabold text-pth-navy sm:text-7xl">
            PthFndR Leadership Academy
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700">
            Lead something real. A practical programme for 16–24-year-olds who want to build confidence, take responsibility on a real project and find their next step.
          </p>
          <a href="#register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-pth-navy px-6 py-4 font-bold text-white hover:bg-pth-navy-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pth-navy">
            Register your interest <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8" aria-label="How the Academy works">
        <div className="rounded-2xl bg-slate-50 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">Six weeks to practise leadership</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Explore your strengths, practise communicating and working in a team, then take responsibility for part of a brief from an employer or community organisation. Use your work and feedback as examples in applications and interviews.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">Three to six months of follow-on support</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Get support to act on your next step, whether you’re exploring work, an apprenticeship, further learning or volunteering.
          </p>
        </div>
      </section>

      <section id="register" className="scroll-mt-28 bg-pth-warm py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-3xl font-bold text-pth-navy">Register your interest</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              We’re planning our first intake for April 2027, starting in Greater Manchester. Young people from across the UK can register interest. We’ll share information about dates, locations and how to apply as plans are confirmed.
            </p>
            <p className="mt-3 text-slate-700">Email us with your first name and town or city.</p>
            <a className="mt-4 inline-flex min-h-11 items-center font-bold text-pth-navy underline underline-offset-4" href={emailLink('Leadership Academy 2027–28 | Participant interest')}>
              Email to register interest
            </a>
            <p className="mt-1 text-sm text-slate-700">We’ll use your details to follow up about the Academy. <Link to="/privacy" className="underline underline-offset-4">Read our privacy policy</Link>.</p>
          </div>
          <div>
            <h2 className="font-heading text-3xl font-bold text-pth-navy">Help bring the Academy to your area</h2>
            <p className="mt-4 leading-relaxed text-slate-700">
              If you work with young people or can host a short project, get in touch about referrals, project briefs or local delivery.
            </p>
            <a className="mt-4 inline-flex min-h-11 items-center font-bold text-pth-navy underline underline-offset-4" href={emailLink('Leadership Academy 2027–28 | Partner enquiry')}>
              Discuss a partnership
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
