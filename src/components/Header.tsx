import { useLocation, Link } from 'react-router-dom';
import { Menu, X, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { getSupabaseClient, getUserRole } from '../services/supabaseClient';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'organisation' | 'school' | 'young_person' | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const location = useLocation();
  const links = [
    ['/for-young-people', 'Work Experience'],
    ['/programmes/leadership-academy', 'Youth Leadership'],
    ['/for-organisations', 'For Organisations'],
    ['/contact', 'Contact'],
  ];

  useEffect(() => {
    const supabase = getSupabaseClient();
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session) {
        const role = await getUserRole();
        setUserRole(role);
      }
      setCheckingAuth(false);
    });
  }, []);

  const dashboardPath = userRole === 'admin' ? '/admin' : userRole === 'school' ? '/school/dashboard' : userRole === 'young_person' ? '/dashboard' : '/organisation/dashboard';

  const navLinkClass = (active: boolean) =>
    `text-sm transition-colors duration-200 py-2 relative group rounded focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-offset-2 ${
      active ? 'text-pth-navy font-bold after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#2B9E82] after:w-full after:scale-x-100' : 'font-medium text-pth-navy hover:text-[#5FD4D4] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#2B9E82] after:w-full after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          
          {/* Logo & Tagline */}
          <Logo size="md" variant="light" href="/" />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Desktop main navigation">
            
            {links.map(([path, label]) => (
              <Link key={path} to={path} aria-current={location.pathname === path ? 'page' : undefined} className={navLinkClass(location.pathname === path)}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Right Side: Action Button */}
          <div className="hidden lg:flex items-center">
            {!checkingAuth && userRole ? (
              <Link
                to={dashboardPath}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-pth-green px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#4ea858] hover:shadow-lg hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-offset-2"
              >
                My Dashboard
              </Link>
            ) : (
              <Link
                to="/signin"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-pth-green px-6 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:bg-[#4ea858] hover:shadow-lg hover:scale-105 cursor-pointer focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-offset-2"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              to={!checkingAuth && userRole ? dashboardPath : "/signin"}
              className="inline-flex items-center justify-center rounded-md p-2 text-pth-navy hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-offset-2"
              aria-label={!checkingAuth && userRole ? "My Dashboard" : "Sign In"}
            >
              <User className="h-6 w-6" aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2 text-pth-navy hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-offset-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <nav id="mobile-menu" aria-label="Mobile main navigation" className="md:hidden border-t border-slate-200 bg-white">
          <div className="space-y-1 px-4 pb-6 pt-4">
            {links.map(([path, label]) => (
              <Link key={path} to={path} aria-current={location.pathname === path ? 'page' : undefined} onClick={() => setIsMobileMenuOpen(false)} className="block rounded-md px-3 py-3 text-base font-medium text-pth-navy hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-pth-green focus:ring-inset">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
