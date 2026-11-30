import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { marketingPages } from '../content/seo/pages';

const path = '/for-young-people';
const linkClass = 'inline-flex min-h-11 items-center font-bold text-pth-navy underline underline-offset-4';

export default function ForYoungPeople() {
  return (
    <>
      <SEO {...marketingPages[path]} url={`https://pthfndr.org${path}`} />
      <section className="bg-pth-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-4xl font-heading text-5xl font-extrabold text-pth-navy sm:text-7xl">Work experience for 16–24-year-olds</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700">
            Work on a real brief from an employer, get feedback and come away with an example of what you can do. PthFndR supports young people in Greater Manchester through short employer projects.
          </p>
          <Link to="/opportunities" className="mt-8 inline-flex items-center rounded-xl bg-pth-navy px-6 py-4 font-bold text-white hover:bg-pth-navy-deep">Browse current opportunities</Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-2xl bg-slate-50 p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">How short employer projects work</h2>
          <p className="mt-3 text-slate-700">These micro-opportunities can run from a few hours to two weeks, depending on the brief. You might review a website or research how an organisation can reach young people. Use your work and the feedback to prepare for applications and interviews. Places depend on project availability.</p>
          <Link to="/assessment" className={linkClass}>Explore your strengths with the free assessment</Link>
        </div>
        <div className="rounded-2xl bg-slate-50 p-8">
          <h2 className="font-heading text-2xl font-bold text-pth-navy">Work experience for your cohort</h2>
          <p className="mt-3 text-slate-700">Colleges, youth providers and commissioners can arrange a six-week Greater Manchester pilot for 15–20 young people, with project preparation, employer feedback and an agreed outcomes report.</p>
          <Link to="/youth-employability-programmes-manchester" className={linkClass}>Explore the six-week employability programme</Link>
          <Link to="/for-organisations/create-opportunities" className={linkClass}>Host a short employer project</Link>
        </div>
      </section>
    </>
  );
}
