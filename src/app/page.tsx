'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { collegesData } from '@/data/colleges';
import RatingStars from '@/components/RatingStars';
import AlertsFeed from '@/components/AlertsFeed';
import {
  Search, MapPin, IndianRupee, Star, GitCompare, Bookmark,
  ArrowUpDown, ChevronRight, GraduationCap, MessageSquare,
} from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { user, savedColleges, compareList, toggleSaveCollege, toggleCompareCollege, setAuthModalOpen } = useAppStore();
  const [mounted, setMounted] = useState(false);

  const [searchTerm, setSearchTerm]     = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [feeRange, setFeeRange]         = useState('All');
  const [minRating, setMinRating]       = useState(0);
  const [sortBy, setSortBy]             = useState('rating');
  const [visibleCount, setVisibleCount] = useState(4);
  const [predExam, setPredExam]         = useState('JEE Main');
  const [predRank, setPredRank]         = useState('');

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setVisibleCount(4); }, [searchTerm, selectedType, selectedState, feeRange, minRating, sortBy]);

  const states = useMemo(
    () => ['All', ...Array.from(new Set(collegesData.map((c) => c.location.state)))],
    []
  );

  const heroImages = ['/clg1.jpg', '/clg2.jpg', '/clg3.jpg'];
  const [heroSlide, setHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const filtered = useMemo(() => {
    let r = [...collegesData];
    if (searchTerm.trim()) {
      const t = searchTerm.toLowerCase();
      r = r.filter((c) =>
        c.name.toLowerCase().includes(t) ||
        c.shortName.toLowerCase().includes(t) ||
        c.location.city.toLowerCase().includes(t) ||
        c.location.state.toLowerCase().includes(t) ||
        c.exams.some((e) => e.toLowerCase().includes(t))
      );
    }
    if (selectedType !== 'All') r = r.filter((c) => c.type === selectedType);
    if (selectedState !== 'All') r = r.filter((c) => c.location.state === selectedState);
    if (feeRange === 'under-50k')  r = r.filter((c) => c.fees < 50000);
    if (feeRange === '50k-2l')     r = r.filter((c) => c.fees >= 50000  && c.fees <= 200000);
    if (feeRange === '2l-5l')      r = r.filter((c) => c.fees >= 200000 && c.fees <= 500000);
    if (feeRange === 'above-5l')   r = r.filter((c) => c.fees > 500000);
    if (minRating > 0)             r = r.filter((c) => c.rating >= minRating);
    if (sortBy === 'rating')         r.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'fees-asc')       r.sort((a, b) => a.fees - b.fees);
    if (sortBy === 'fees-desc')      r.sort((a, b) => b.fees - a.fees);
    if (sortBy === 'placement-desc') r.sort((a, b) => b.placement.avgPackage - a.placement.avgPackage);
    return r;
  }, [searchTerm, selectedType, selectedState, feeRange, minRating, sortBy]);

  const paginated = filtered.slice(0, visibleCount);
  const hasMore   = filtered.length > visibleCount;

  const handleSave = (id: string) => {
    if (!user) { setAuthModalOpen(true); return; }
    toggleSaveCollege(id);
  };

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!predRank) return;
    router.push(`/predictor?exam=${encodeURIComponent(predExam)}&rank=${encodeURIComponent(predRank)}`);
  };

  const sel = 'w-full px-2.5 py-2 border border-slate-200 text-xs font-medium bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 text-slate-700';

  return (
    <div className="flex flex-col gap-6">

      {/* Hero */}
      <section className="bg-slate-900 text-white rounded-xl p-7 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 max-w-2xl">
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-2">
            Find the College That Fits Your Future
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
            Search top Indian institutes by fees, placements, ratings &amp; location. Compare side-by-side or use our rank predictor.
          </p>
          <div className="relative max-w-xl mt-6">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, city, state or exam — e.g. IIT Delhi, JEE, MBBS…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 text-white placeholder-slate-400 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {['All', 'Engineering', 'Management', 'Medical', 'Arts & Science'].map((type) => (
              <button key={type} onClick={() => setSelectedType(type)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                  selectedType === type
                    ? 'bg-sky-500 border-sky-500 text-white'
                    : 'bg-white/10 border-white/20 text-slate-300 hover:bg-white/20'
                }`}>
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:block flex-1 max-w-md">
          <div className="relative h-[320px] overflow-hidden rounded-3xl border border-white/20 bg-white/5">
            <div
              className="flex h-full transition-transform duration-700"
              style={{ transform: `translateX(-${heroSlide * 100}%)` }}>
              {heroImages.map((src, index) => (
                <div key={index} className="relative min-w-full h-full">
                  <Image src={src} alt={`Hero image ${index + 1}`} fill className="object-cover opacity-90" />
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center justify-center gap-2">
            {heroImages.map((_, index) => (
              <span
                key={index}
                className={`block h-2.5 w-2.5 rounded-full transition-all ${
                  heroSlide === index ? 'bg-sky-400' : 'bg-white/40'
                }`} />
            ))}
          </div>
        </div>
      </section>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Listings — 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-5">

          {/* Filters */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">State</label>
              <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} className={sel}>
                {states.map((s) => <option key={s} value={s}>{s === 'All' ? 'All States' : s}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Annual Fees</label>
              <select value={feeRange} onChange={(e) => setFeeRange(e.target.value)} className={sel}>
                <option value="All">All Ranges</option>
                <option value="under-50k">Under ₹50 K</option>
                <option value="50k-2l">₹50 K – ₹2 L</option>
                <option value="2l-5l">₹2 L – ₹5 L</option>
                <option value="above-5l">Above ₹5 L</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Min Rating</label>
              <select value={minRating} onChange={(e) => setMinRating(parseFloat(e.target.value))} className={sel}>
                <option value="0">All Ratings</option>
                <option value="4.8">4.8 +</option>
                <option value="4.5">4.5 +</option>
                <option value="4.0">4.0 +</option>
              </select>
            </div>
          </div>

          {/* Sort bar */}
          <div className="flex items-center justify-between text-xs px-0.5">
            <span className="font-medium text-slate-500">{filtered.length} college{filtered.length !== 1 && 's'} found</span>
            <div className="flex items-center gap-1.5 text-slate-500">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sort:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-semibold text-slate-700 focus:outline-none cursor-pointer">
                <option value="rating">Rating</option>
                <option value="fees-asc">Fees ↑</option>
                <option value="fees-desc">Fees ↓</option>
                <option value="placement-desc">Avg Package ↓</option>
              </select>
            </div>
          </div>

          {/* Cards */}
          <div className="flex flex-col gap-4">
            {paginated.length > 0 ? paginated.map((college, idx) => {
              const isSaved     = mounted && savedColleges.includes(college.id);
              const isComparing = mounted && compareList.includes(college.id);
              const collegeLogo = ['/clg1.jpg', '/clg2.jpg', '/clg3.jpg'][idx % 3];
              return (
                <div key={college.id}
                  className={`bg-white border rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-4 ${
                    isComparing ? 'border-sky-300 ring-1 ring-sky-100' : 'border-slate-200'
                  }`}>
                  {/* Card header */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex items-start gap-3">
                      <div className="relative w-11 h-11 bg-sky-50 border border-sky-100 rounded-lg flex-shrink-0 overflow-hidden">
                        <Image src={collegeLogo} alt={college.name} fill className="object-cover" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                          <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded">
                            {college.type}
                          </span>
                          <span className="text-[11px] text-slate-400 flex items-center gap-0.5">
                            <MapPin className="w-3 h-3" />{college.location.city}, {college.location.state}
                          </span>
                        </div>
                        <Link href={`/colleges/${college.id}`}
                          className="font-bold text-base text-slate-900 hover:text-sky-600 transition-colors leading-snug">
                          {college.name}
                        </Link>
                      </div>
                    </div>
                    <button onClick={() => handleSave(college.id)} title={isSaved ? 'Remove' : 'Save'}
                      className={`p-2 rounded border transition-colors flex-shrink-0 ${
                        isSaved ? 'bg-sky-50 border-sky-200 text-sky-600' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'
                      }`}>
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-sky-500' : ''}`} />
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 border border-slate-100 rounded-lg overflow-hidden divide-x divide-slate-100 bg-slate-50 text-center">
                    <div className="p-2.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Rating</p>
                      <div className="flex justify-center"><RatingStars rating={college.rating} /></div>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Annual Fee</p>
                      <p className="font-bold text-sm text-slate-800">
                        {college.fees >= 100000 ? `₹${(college.fees / 100000).toFixed(1)} L` : `₹${college.fees.toLocaleString('en-IN')}`}
                      </p>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Avg Package</p>
                      <p className="font-bold text-sm text-emerald-600">{college.placement.avgPackage} LPA</p>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Exams</p>
                      <p className="font-semibold text-xs text-slate-700 truncate px-1">{college.exams.join(', ')}</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      Placed: <strong className="text-slate-700">{college.placement.placementRate}%</strong>
                      {' '}· Highest: <strong className="text-slate-700">₹{college.placement.highestPackage} LPA</strong>
                    </p>
                    <div className="flex gap-2">
                      <button onClick={() => toggleCompareCollege(college.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 border rounded text-xs font-semibold transition-all ${
                          isComparing
                            ? 'bg-sky-600 border-sky-600 text-white'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-sky-300 hover:text-sky-600'
                        }`}>
                        <GitCompare className="w-3.5 h-3.5" />
                        {isComparing ? 'Added' : 'Compare'}
                      </button>
                      <Link href={`/colleges/${college.id}`}
                        className="flex items-center gap-1 px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded text-xs font-semibold transition-all">
                        Details <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }) : (
              <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-sm">
                <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-base text-slate-700 mb-1">No colleges found</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto mb-4">Try adjusting your location, stream, or fee filters.</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedType('All'); setSelectedState('All'); setFeeRange('All'); setMinRating(0); }}
                  className="px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded hover:bg-sky-700 transition-all">
                  Reset Filters
                </button>
              </div>
            )}

            {hasMore && (
              <button onClick={() => setVisibleCount((p) => p + 4)}
                className="w-full py-3 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-200 transition-all shadow-sm">
                Load More Colleges
              </button>
            )}
          </div>
        </div>

        {/* Sidebar — 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-5">

          {/* Predictor widget */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <GraduationCap className="w-5 h-5 text-sky-600" />
              <h3 className="font-semibold text-sm text-slate-800">Quick Predictor</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">Enter your exam and rank to see matching colleges instantly.</p>
            <form onSubmit={handlePredict} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Exam</label>
                <select value={predExam} onChange={(e) => setPredExam(e.target.value)} className={sel}>
                  {['JEE Main', 'CAT', 'NEET', 'BITSAT', 'CUET'].map((e) => <option key={e}>{e}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {predExam === 'CAT' ? 'Percentile' : 'All India Rank'}
                </label>
                <input type="number" required placeholder={predExam === 'CAT' ? '98.5' : '1500'} value={predRank}
                  onChange={(e) => setPredRank(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400" />
              </div>
              <button type="submit"
                className="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-sm rounded transition-all flex items-center justify-center gap-1">
                Calculate Chances <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          <AlertsFeed />

          {/* Recent Q&A */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageSquare className="w-4 h-4 text-sky-600" />
              <h3 className="font-semibold text-sm text-slate-800">Recent Discussions</h3>
            </div>
            {[
              { href: '/forum#q1', title: 'Is BITS Pilani CSE worth high fees vs top NITs?', by: 'Aarav Mehta', replies: 12 },
              { href: '/forum#q2', title: 'Cutoff rank trend for AIIMS Delhi MBBS?',         by: 'Rohan D.',    replies: 15 },
              { href: '/forum#q3', title: 'Does IIM-A accept freshers with no experience?',  by: 'Neha A.',     replies: 19 },
            ].map((q, i) => (
              <div key={i} className={`flex flex-col gap-1 ${i > 0 ? 'pt-3 border-t border-slate-100' : ''}`}>
                <Link href={q.href} className="text-xs font-semibold text-slate-700 hover:text-sky-600 leading-snug line-clamp-2">{q.title}</Link>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>{q.by}</span><span>{q.replies} replies</span>
                </div>
              </div>
            ))}
            <Link href="/forum"
              className="mt-1 text-center text-xs font-semibold text-sky-600 hover:text-sky-700 bg-sky-50 border border-sky-100 hover:border-sky-200 rounded py-1.5 block transition-all">
              View All Discussions →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
