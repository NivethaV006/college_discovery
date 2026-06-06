import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-sky-600 p-1 rounded">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-base text-slate-900">
                College<span className="text-sky-600">Discover</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm mb-4 leading-relaxed">
              India's college discovery and decision-making platform. Search, compare, and get mock admission
              predictions for engineering, management, medical, and liberal arts universities.
            </p>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} CollegeDiscover. Built for high performance &amp; decision intelligence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">Features</h3>
            <ul className="space-y-2">
              {[
                { href: '/',          label: 'College Search' },
                { href: '/compare',   label: 'Side-by-Side Compare' },
                { href: '/predictor', label: 'College Predictor' },
                { href: '/forum',     label: 'Q&A Discussion Forum' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-slate-600 hover:text-sky-600 font-medium transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">Help & Resources</h3>
            <ul className="space-y-2">
              {['Saved Universities', 'Admissions Helpline', 'Terms of Service', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <span className="text-sm text-slate-400 cursor-not-allowed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
