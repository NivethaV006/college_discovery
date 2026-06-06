'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppStore } from '@/store/appStore';
import { collegesData } from '@/data/colleges';
import AlertsFeed from '@/components/AlertsFeed';
import { Bookmark, User, LogOut, GitCompare, ArrowUpRight, Mail, Lock, Key } from 'lucide-react';

export default function ProfilePage() {
  const { user, savedColleges, compareList, login, signup, logout, toggleSaveCollege, toggleCompareCollege, clearCompareList } = useAppStore();

  const [mounted, setMounted]   = useState(false);
  const [activeTab, setActiveTab] = useState<'saved' | 'compare'>('saved');
  const [isLogin, setIsLogin]   = useState(true);
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');

  useEffect(() => { setMounted(true); }, []);

  const savedList   = useMemo(() => !mounted ? [] : savedColleges.map((id) => collegesData.find((c) => c.id === id)).filter(Boolean) as typeof collegesData, [savedColleges, mounted]);
  const compareList2 = useMemo(() => !mounted ? [] : compareList.map((id)  => collegesData.find((c) => c.id === id)).filter(Boolean) as typeof collegesData, [compareList, mounted]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password || (!isLogin && !name)) { setError('Please fill in all fields.'); return; }
    if (!email.includes('@')) { setError('Invalid email address.'); return; }
    if (isLogin) {
      const n = email.split('@')[0];
      login(n.charAt(0).toUpperCase() + n.slice(1), email);
    } else {
      signup(name, email);
    }
    setName(''); setEmail(''); setPassword('');
  };

  const inp = 'w-full px-3 py-2.5 border border-slate-200 rounded-md text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 bg-white';

  return (
    <div className="flex flex-col gap-6">
      {/* Hero */}
      <section className="bg-slate-900 text-white rounded-xl p-7 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold mb-1">
            {user ? `Welcome back, ${user.name}` : 'Student Dashboard'}
          </h1>
          <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
            {user
              ? 'Manage your bookmarked colleges, comparison list, and account settings.'
              : 'Sign in to save colleges, track comparisons, and participate in discussions.'}
          </p>
        </div>
        {user && (
          <button onClick={logout}
            className="hidden sm:flex items-center gap-2 px-4 py-2 border border-white/20 hover:bg-white/10 text-white text-sm font-medium rounded transition-all">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        )}
      </section>

      {!user ? (
        /* Guest view */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Auth card */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
            {/* Tabs */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-lg mb-6">
              {[{ id: 'login', label: 'Sign In', icon: Key }, { id: 'signup', label: 'Register', icon: User }].map(({ id, label, icon: Icon }) => {
                const active = isLogin ? id === 'login' : id === 'signup';
                return (
                  <button key={id} onClick={() => { setIsLogin(id === 'login'); setError(''); }}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-semibold rounded-md transition-all ${
                      active ? 'bg-white text-sky-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                    }`}>
                    <Icon className="w-4 h-4" /> {label}
                  </button>
                );
              })}
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 p-3 rounded text-xs font-medium">{error}</div>
            )}

            <form onSubmit={handleAuth} className="flex flex-col gap-4">
              {!isLogin && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                    <input type="text" required placeholder="John Doe" value={name}
                      onChange={(e) => setName(e.target.value)} className={`pl-9 ${inp}`} />
                  </div>
                </div>
              )}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input type="email" required placeholder="you@example.com" value={email}
                    onChange={(e) => setEmail(e.target.value)} className={`pl-9 ${inp}`} />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                  <input type="password" required placeholder="••••••••" value={password}
                    onChange={(e) => setPassword(e.target.value)} className={`pl-9 ${inp}`} />
                </div>
              </div>
              <button type="submit"
                className="w-full py-2.5 mt-1 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded transition-all shadow-sm">
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <p className="mt-4 text-center text-xs text-slate-500">
              {isLogin ? "Don't have an account? " : 'Already registered? '}
              <button onClick={() => { setIsLogin(!isLogin); setError(''); }}
                className="font-semibold text-sky-600 hover:underline">
                {isLogin ? 'Register' : 'Sign In'}
              </button>
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm flex flex-col gap-4">
            <h3 className="font-semibold text-sm text-slate-800 border-b border-slate-100 pb-3">Account Benefits</h3>
            <ul className="flex flex-col gap-4">
              {[
                { icon: Bookmark,   title: 'Save Universities',       desc: 'Bookmark prospective colleges and retrieve them instantly.' },
                { icon: GitCompare, title: 'Comparison Slots',         desc: 'Save comparison lists to review with family or advisors.' },
                { icon: User,       title: 'Forum Participation',      desc: 'Post questions, answer threads, and upvote helpful replies.' },
              ].map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-sky-50 border border-sky-100 rounded flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-800">{title}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        /* Logged-in dashboard */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 flex flex-col gap-5">

            {/* Tabs */}
            <div className="flex border-b border-slate-200 bg-white rounded-t-lg">
              {[
                { id: 'saved',   label: `Bookmarked (${savedList.length})` },
                { id: 'compare', label: `Compare List (${compareList2.length})` },
              ].map((t) => (
                <button key={t.id} onClick={() => setActiveTab(t.id as any)}
                  className={`px-5 py-3 text-sm font-semibold transition-all ${
                    activeTab === t.id
                      ? 'border-b-2 border-sky-600 text-sky-700 bg-sky-50/40'
                      : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                  }`}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-b-lg rounded-tr-lg p-6 shadow-sm min-h-[380px]">

              {activeTab === 'saved' && (
                <div className="flex flex-col gap-3">
                  {savedList.length > 0 ? savedList.map((college) => {
                    const imgIndex = collegesData.findIndex((c) => c.id === college.id) % 3;
                    const collegeImg = ['/clg1.jpg', '/clg2.jpg', '/clg3.jpg'][imgIndex];
                    return (
                      <div key={college.id}
                        className="flex items-center justify-between gap-4 border border-slate-100 rounded-lg p-4 hover:border-slate-200 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="relative w-10 h-10 bg-sky-50 border border-sky-100 rounded-lg flex-shrink-0 overflow-hidden">
                            <Image src={collegeImg} alt={college.name} fill className="object-cover" />
                          </div>
                          <div>
                            <span className="bg-slate-100 text-slate-500 text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded">
                              {college.type}
                            </span>
                            <p className="font-semibold text-sm text-slate-900 mt-0.5">{college.shortName}</p>
                            <p className="text-xs text-slate-400">{college.location.city}, {college.location.state}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => toggleSaveCollege(college.id)}
                            className="text-xs text-red-500 hover:text-red-700 font-medium">Remove</button>
                          <Link href={`/colleges/${college.id}`}
                            className="flex items-center gap-0.5 px-3 py-1.5 bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold rounded hover:bg-sky-100 transition-all">
                            View <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })
                  : (
                    <div className="text-center py-14">
                      <Bookmark className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                      <h4 className="font-semibold text-slate-700 mb-1">No saved colleges yet</h4>
                      <p className="text-sm text-slate-500 mb-4">Bookmark colleges from listings to see them here.</p>
                      <Link href="/" className="px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded hover:bg-sky-700 transition-all inline-block">
                        Explore Colleges
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'compare' && (
                <div className="flex flex-col gap-4">
                  {compareList2.length > 0 ? (
                    <>
                      <div className="flex justify-between items-center text-xs border-b border-slate-100 pb-2">
                        <span className="text-slate-500">{compareList2.length} college{compareList2.length !== 1 && 's'} in comparison slot</span>
                        <button onClick={clearCompareList} className="text-red-500 hover:text-red-700 font-semibold">Clear all</button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {compareList2.map((college) => (
                          <div key={college.id} className="flex items-center justify-between border border-slate-100 rounded-lg p-3 hover:border-slate-200 transition-colors">
                            <div>
                              <p className="font-semibold text-sm text-slate-900">{college.shortName}</p>
                              <p className="text-xs text-slate-400">{college.type} · {college.location.city}</p>
                            </div>
                            <button onClick={() => toggleCompareCollege(college.id)}
                              className="text-xs text-red-500 hover:text-red-700 font-medium">Remove</button>
                          </div>
                        ))}
                      </div>
                      <Link href="/compare"
                        className="w-full text-center py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded transition-all flex items-center justify-center gap-2 mt-2">
                        <GitCompare className="w-4 h-4" /> Open Side-by-Side Comparison
                      </Link>
                    </>
                  ) : (
                    <div className="text-center py-14">
                      <GitCompare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                      <h4 className="font-semibold text-slate-700 mb-1">No colleges in compare list</h4>
                      <p className="text-sm text-slate-500 mb-4">Click Compare on any college card to add it here.</p>
                      <Link href="/" className="px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded hover:bg-sky-700 transition-all inline-block">
                        Browse Colleges
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile logout */}
            <button onClick={logout}
              className="sm:hidden w-full py-2.5 border border-slate-200 rounded text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 flex items-center justify-center gap-2 transition-all">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          <div className="lg:col-span-4">
            <AlertsFeed />
          </div>
        </div>
      )}
    </div>
  );
}
