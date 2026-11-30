import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { marketingPages } from '../content/seo/pages';

export default function Programmes() {
  return (
    <>
      <SEO {...marketingPages['/programmes']} url="https://pthfndr.org/programmes" />
      <section className="bg-pth-warm py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-5xl font-extrabold text-pth-navy">Work experience and youth leadership</h1>
          <p className="mt-6 max-w-2xl text-xl text-slate-700">Explore two ways to build practical skills with PthFndR if you’re aged 16–24.</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 font-bold text-pth-navy underline-offset-4">
            <Link className="underline" to="/for-young-people">Explore work experience</Link>
            <Link className="underline" to="/programmes/leadership-academy">Explore the Leadership Academy</Link>
          </div>
        </div>
      </section>
    </>
  );
}
