'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { collegesData } from '@/data/colleges';
import RatingStars from '@/components/RatingStars';
import AlertsFeed from '@/components/AlertsFeed';
import {
  MapPin, GitCompare, Bookmark, ArrowLeft, GraduationCap,
  Building, Trophy, ArrowUpRight, MessageSquare, Star,
} from 'lucide-react';

export default function CollegeDetailPage() {
  const params  = useParams();
  const router  = useRouter();
  const id      = params.id as string;

  const { user, savedColleges, compareList, toggleSaveCollege, toggleCompareCollege, setAuthModalOpen } = useAppStore();
  const [mounted, setMounted]       = useState(false);
  const [activeTab, setActiveTab]   = useState<'overview' | 'courses' | 'placements' | 'reviews'>('overview');
  const [reviews, setReviews]       = useState<any[]>([]);
  const [revRating, setRevRating]   = useState(5);
  const [revTitle, setRevTitle]     = useState('');
  const [revContent, setRevContent] = useState('');
  const [revAuthor, setRevAuthor]   = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const college = useMemo(() => collegesData.find((c) => c.id === id), [id]);
  const collegeImgIndex = useMemo(() => {
    const idx = collegesData.findIndex((c) => c.id === id);
    return idx >= 0 ? idx % 3 : 0;
  }, [id]);
  const collegeImg = ['/clg1.jpg', '/clg2.jpg', '/clg3.jpg'][collegeImgIndex];

  useEffect(() => {
    setMounted(true);
    if (college) setReviews(college.reviews);
  }, [college]);

  if (!college) return (
    <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-sm">
      <h3 className="font-bold text-lg text-slate-700 mb-2">College not found</h3>
      <Link href="/" className="px-4 py-2 bg-sky-600 text-white text-sm font-semibold rounded hover:bg-sky-700 transition-all inline-block">
        Back to Home
      </Link>
    </div>
  );

  const isSaved     = mounted && savedColleges.includes(college.id);
  const isComparing = mounted && compareList.includes(college.id);

  const handleSave = () => { if (!user) { setAuthModalOpen(true); return; } toggleSaveCollege(college.id); };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revTitle || !revContent) return;
    const author = user ? user.name : (revAuthor.trim() || 'Anonymous');
    setReviews((prev) => [{ id: `r-${Date.now()}`, author, rating: revRating, title: revTitle, content: revContent, date: new Date().toISOString().split('T')[0] }, ...prev]);
    setSuccessMsg('Review submitted successfully!');
    setRevTitle(''); setRevContent(''); setRevAuthor(''); setRevRating(5);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  const tabs = [
    { id: 'overview',   label: 'Overview' },
    { id: 'courses',    label: 'Courses & Fees' },
    { id: 'placements', label: 'Placements' },
    { id: 'reviews',    label: `Reviews (${reviews.length})` },
  ];

  const inp = 'w-full px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 bg-white';

  return (
    <div className="flex flex-col gap-6">
      <button onClick={() => router.back()}
        className="self-start flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      {/* Title block */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-start gap-4">
            <div className="relative w-14 h-14 bg-sky-50 border border-sky-100 rounded-xl flex-shrink-0 overflow-hidden">
              <Image src={collegeImg} alt={college.name} fill className="object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded">
                  {college.type}
                </span>
                <span className="text-xs text-slate-500 flex items-center gap-0.5">
                  <MapPin className="w-3.5 h-3.5" />{college.location.city}, {college.location.state}
                </span>
              </div>
              <h1 className="font-extrabold text-2xl md:text-3xl text-slate-900 leading-tight">{college.name}</h1>
              <div className="flex items-center gap-3 mt-1.5">
                <RatingStars rating={college.rating} size={16} />
                <span className="text-xs text-slate-400">·</span>
                <span className="text-xs text-slate-500 font-medium">Exams: {college.exams.join(', ')}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto border-t border-slate-100 md:border-t-0 pt-4 md:pt-0">
            <button onClick={handleSave}
              className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2 border rounded text-sm font-semibold transition-all ${
                isSaved ? 'bg-sky-50 border-sky-200 text-sky-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}>
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-sky-500' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button onClick={() => toggleCompareCollege(college.id)}
              className={`flex-1 md:flex-none flex items-center justify-center gap-1.5 px-4 py-2 border rounded text-sm font-semibold transition-all ${
                isComparing ? 'bg-sky-600 border-sky-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}>
              <GitCompare className="w-4 h-4" />
              {isComparing ? 'Comparing' : 'Compare'}
            </button>
          </div>
        </div>
      </section>

      {/* Detail layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left — tabs (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {/* Tab bar */}
          <div className="flex border-b border-slate-200 bg-white rounded-t-lg overflow-hidden">
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActiveTab(t.id as any)}
                className={`px-4 py-3 text-sm font-semibold transition-all whitespace-nowrap ${
                  activeTab === t.id
                    ? 'border-b-2 border-sky-600 text-sky-700 bg-sky-50/50'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          <div className="bg-white border border-slate-200 rounded-b-lg rounded-tr-lg p-6 shadow-sm min-h-[400px]">

            {activeTab === 'overview' && (
              <div className="flex flex-col gap-5">
                <div>
                  <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5 mb-3">
                    <Building className="w-4 h-4 text-sky-600" /> About the Institution
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{college.overview}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-4">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">Establishment</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>Type: <span className="font-medium text-slate-800">Autonomous Institute</span></li>
                      <li>Status: <span className="font-medium text-slate-800">Deemed University</span></li>
                      <li>Accreditation: <span className="font-medium text-slate-800">NAAC A++ Grade</span></li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 border border-slate-100 rounded-lg p-4">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">Admissions</h4>
                    <ul className="text-sm text-slate-600 space-y-1.5">
                      <li>Exams: <span className="font-medium text-slate-800">{college.exams.join(', ')}</span></li>
                      <li>Mode: <span className="font-medium text-slate-800">Online Counseling</span></li>
                      <li>App Fee: <span className="font-medium text-slate-800">₹1,500 – ₹2,000</span></li>
                    </ul>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5 mb-3">
                    <Trophy className="w-4 h-4 text-sky-600" /> Key Achievements
                  </h3>
                  <ul className="text-sm text-slate-600 space-y-2 list-disc list-inside">
                    <li>NIRF Category Rank: Top 5 in India.</li>
                    <li>Active entrepreneurship cell with on-campus incubation support.</li>
                    <li>Global partnerships with MIT, Stanford &amp; NUS for semester exchange.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-sky-600" /> Offered Programs
                </h3>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200">
                      <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <th className="p-3">Course / Degree</th>
                        <th className="p-3 w-[90px]">Duration</th>
                        <th className="p-3 w-[80px]">Seats</th>
                        <th className="p-3 w-[120px] text-right">Annual Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {college.courses.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                          <td className="p-3 font-medium text-slate-800">{c.name}</td>
                          <td className="p-3 text-slate-500">{c.duration}</td>
                          <td className="p-3 text-slate-500">{c.seats}</td>
                          <td className="p-3 text-right font-semibold text-slate-800">₹{c.fees.toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'placements' && (
              <div className="flex flex-col gap-5">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-sky-600" /> Placement Statistics (2025 Batch)
                  </h3>
                  <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {college.placement.placementRate}% Placed
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Average CTC', value: `₹${college.placement.avgPackage} LPA`, color: 'text-emerald-600' },
                    { label: 'Highest CTC',  value: `₹${college.placement.highestPackage} LPA`, color: 'text-slate-800' },
                    { label: 'Placement Rate', value: `${college.placement.placementRate}%`, color: 'text-slate-800' },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-slate-50 border border-slate-100 rounded-lg p-4 text-center">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{stat.label}</p>
                      <p className={`text-2xl font-extrabold ${stat.color}`}>{stat.value}</p>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-semibold text-xs uppercase tracking-wider text-slate-400 mb-3">Top Recruiters</h4>
                  <div className="flex flex-wrap gap-2">
                    {college.placement.topRecruiters.map((r, i) => (
                      <span key={i} className="bg-white border border-slate-200 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">{r}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="flex flex-col gap-5">
                {/* Submit form */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-col gap-3">
                  <h4 className="font-semibold text-sm text-slate-800">Share Your Experience</h4>
                  {successMsg && (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-2.5 rounded text-xs font-medium">{successMsg}</div>
                  )}
                  <form onSubmit={handleReview} className="flex flex-col gap-3">
                    {!user && (
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-slate-500">Your Name</label>
                        <input type="text" required placeholder="Jane Doe" value={revAuthor} onChange={(e) => setRevAuthor(e.target.value)} className={inp} />
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-slate-500">Rating</label>
                        <select value={revRating} onChange={(e) => setRevRating(parseInt(e.target.value))} className={inp}>
                          {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} Stars</option>)}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-slate-500">Title</label>
                        <input type="text" required placeholder="e.g. Great Campus Life" value={revTitle} onChange={(e) => setRevTitle(e.target.value)} className={inp} />
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-slate-500">Review</label>
                      <textarea required rows={3} placeholder="Discuss academics, hostels, placements…" value={revContent}
                        onChange={(e) => setRevContent(e.target.value)} className={`${inp} resize-none`} />
                    </div>
                    <button type="submit"
                      className="self-start px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded transition-all">
                      Post Review
                    </button>
                  </form>
                </div>

                {/* Reviews list */}
                <div className="flex flex-col gap-3">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="border border-slate-200 rounded-lg p-4 hover:border-slate-300 transition-colors">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-slate-800">{rev.author}</span>
                          <span className="text-xs text-slate-400">{rev.date}</span>
                        </div>
                        <RatingStars rating={rev.rating} size={13} />
                      </div>
                      <p className="font-semibold text-sm text-slate-800 mb-1">{rev.title}</p>
                      <p className="text-xs text-slate-500 leading-relaxed">{rev.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right — sidebar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Quick facts */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <h3 className="font-semibold text-sm text-slate-800 border-b border-slate-100 pb-3 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-sky-600" /> Quick Facts
            </h3>
            <dl className="flex flex-col gap-2.5">
              {[
                { label: 'Stream',      value: college.type },
                { label: 'Annual Fee',  value: college.fees >= 100000 ? `₹${(college.fees/100000).toFixed(2)} Lakhs` : `₹${college.fees.toLocaleString('en-IN')}` },
                { label: 'Avg Package', value: `₹${college.placement.avgPackage} LPA`, green: true },
                { label: 'Cutoff (AIR)', value: `${Math.min(...college.courses.map((c)=>c.cutoffRank))} – ${Math.max(...college.courses.map((c)=>c.cutoffRank))}` },
                { label: 'Exams',       value: college.exams.join(', ') },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm border-b border-slate-50 pb-2">
                  <span className="text-slate-500 font-medium">{item.label}</span>
                  <span className={`font-semibold ${item.green ? 'text-emerald-600' : 'text-slate-800'}`}>{item.value}</span>
                </div>
              ))}
            </dl>
            <Link href={`/predictor?exam=${encodeURIComponent(college.exams[0])}`}
              className="mt-1 w-full text-center py-2 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-semibold text-xs rounded transition-all flex items-center justify-center gap-1">
              Check Cutoff Eligibility <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <AlertsFeed />

          {/* Q&A link */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <MessageSquare className="w-4 h-4 text-sky-600" />
              <h3 className="font-semibold text-sm text-slate-800">Ask Seniors</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Connect with alumni of {college.shortName} to ask about hostel life, grading, and placement support.
            </p>
            <Link href={`/forum?college=${encodeURIComponent(college.id)}`}
              className="text-center text-xs font-semibold text-sky-600 hover:text-sky-700 bg-sky-50 border border-sky-100 hover:border-sky-200 rounded py-1.5 block transition-all">
              Browse College Forum →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
