'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { collegesData, College, CourseInfo } from '@/data/colleges';
import AlertsFeed from '@/components/AlertsFeed';
import { GraduationCap, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

interface Rec { college: College; course: CourseInfo; chance: 'High' | 'Medium' | 'Low'; score: number; cutoff: number; }

function PredictorContent() {
  const sp     = useSearchParams();
  const router = useRouter();

  const [exam,           setExam]          = useState(sp.get('exam') || 'JEE Main');
  const [rank,           setRank]          = useState(sp.get('rank') || '');
  const [category,       setCategory]      = useState('General / Open');
  const [hasCalculated,  setHasCalculated] = useState(false);

  useEffect(() => {
    const e = sp.get('exam'), r = sp.get('rank');
    if (e) setExam(e);
    if (r) { setRank(r); setHasCalculated(true); }
  }, [sp]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank) return;
    router.replace(`/predictor?exam=${encodeURIComponent(exam)}&rank=${encodeURIComponent(rank)}`);
    setHasCalculated(true);
  };

  const results = useMemo((): Rec[] => {
    if (!hasCalculated || !rank) return [];
    const val = parseFloat(rank);
    if (isNaN(val)) return [];

    const list: Rec[] = [];
    collegesData.forEach((college) => {
      if (!college.exams.some((ex) => ex.toLowerCase() === exam.toLowerCase())) return;
      college.courses.forEach((course) => {
        const cutoff = course.cutoffRank;
        let chance: 'High' | 'Medium' | 'Low' = 'Low';
        let score = 10;

        if (exam === 'CAT') {
          if      (val >= cutoff)       { chance = 'High';   score = Math.min(98, 90 + (val - cutoff) * 5); }
          else if (val >= cutoff - 2)   { chance = 'Medium'; score = Math.max(50, 80 - (cutoff - val) * 15); }
          else                          { chance = 'Low';    score = Math.max(5,  40 - (cutoff - val) * 10); }
        } else {
          if      (val <= cutoff)          { chance = 'High';   score = Math.min(98, 90 + ((cutoff - val) / cutoff) * 8); }
          else if (val <= cutoff * 1.25)   { chance = 'Medium'; score = Math.max(50, 80 - ((val - cutoff) / cutoff) * 120); }
          else                             { chance = 'Low';    score = Math.max(5,  40 - ((val - cutoff) / cutoff) * 20); }
        }
        list.push({ college, course, chance, score: Math.round(score), cutoff });
      });
    });

    return list.sort((a, b) => {
      const o: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
      return o[b.chance] !== o[a.chance] ? o[b.chance] - o[a.chance] : b.college.rating - a.college.rating;
    });
  }, [exam, rank, hasCalculated]);

  const sel = 'w-full px-3 py-2.5 border border-slate-200 text-sm bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 text-slate-700';

  const chanceStyle: Record<string, { badge: string; bar: string; text: string }> = {
    High:   { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', bar: 'bg-emerald-500', text: 'text-emerald-700' },
    Medium: { badge: 'bg-amber-100   text-amber-700   border-amber-200',   bar: 'bg-amber-400',   text: 'text-amber-700'   },
    Low:    { badge: 'bg-red-100     text-red-700     border-red-200',     bar: 'bg-red-400',     text: 'text-red-700'     },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* Left — form + results (8 cols) */}
      <div className="lg:col-span-8 flex flex-col gap-6">

        {/* Form */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
          <h2 className="font-semibold text-base text-slate-800 flex items-center gap-2 mb-5">
            <GraduationCap className="w-5 h-5 text-sky-600" /> Check Admission Chances
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Entrance Exam</label>
              <select value={exam} onChange={(e) => { setExam(e.target.value); setRank(''); setHasCalculated(false); }} className={sel}>
                {['JEE Main', 'CAT', 'NEET', 'BITSAT', 'CUET'].map((ex) => <option key={ex}>{ex}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {exam === 'CAT' ? 'CAT Percentile' : 'All India Rank (AIR)'}
              </label>
              <input type="number" required step={exam === 'CAT' ? '0.01' : '1'}
                placeholder={exam === 'CAT' ? '98.5' : '1200'} value={rank}
                onChange={(e) => setRank(e.target.value)}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-md text-sm placeholder-slate-400 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Seat Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className={sel}>
                {['General / Open', 'OBC-NCL', 'SC', 'ST', 'EWS'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="sm:col-span-3">
              <button type="submit"
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-semibold text-sm rounded-md transition-all flex items-center justify-center gap-2 shadow-sm">
                <Sparkles className="w-4 h-4" /> Predict Recommended Colleges
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-sm text-slate-700 border-b border-slate-200 pb-2">
            {hasCalculated ? `${results.length} match${results.length !== 1 ? 'es' : ''} found` : 'Awaiting your details above'}
          </h3>

          {hasCalculated ? (
            results.length > 0 ? results.map((rec, idx) => {
              const cs = chanceStyle[rec.chance];
              return (
                <div key={`${rec.college.id}-${rec.course.id}-${idx}`}
                  className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase px-2 py-0.5 rounded">{rec.college.type}</span>
                        <span className="text-xs text-slate-400 flex items-center gap-0.5">
                          <MapPin className="w-3 h-3" />{rec.college.location.city}
                        </span>
                      </div>
                      <Link href={`/colleges/${rec.college.id}`} className="font-bold text-base text-slate-900 hover:text-sky-600 transition-colors">
                        {rec.college.name}
                      </Link>
                      <p className="text-sm text-slate-500 mt-0.5">{rec.course.name}</p>
                    </div>
                    <div className={`flex-shrink-0 border rounded-lg px-3 py-2 text-center ${cs.badge}`}>
                      <p className="text-xs font-bold">{rec.chance} Chance</p>
                      <p className="text-lg font-extrabold">{rec.score}%</p>
                    </div>
                  </div>

                  {/* Stats strip */}
                  <div className="grid grid-cols-3 bg-slate-50 border border-slate-100 rounded-lg divide-x divide-slate-100 text-center text-xs">
                    <div className="p-2.5">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">Cutoff</p>
                      <p className="font-semibold text-slate-700">{exam === 'CAT' ? `${rec.cutoff} %ile` : `AIR ${rec.cutoff}`}</p>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">Your Score</p>
                      <p className="font-semibold text-slate-700">{exam === 'CAT' ? `${rank} %ile` : `AIR ${rank}`}</p>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">Annual Fee</p>
                      <p className="font-semibold text-slate-700">₹{rec.course.fees.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Eligibility</span>
                      <span className={`font-semibold ${cs.text}`}>{rec.score}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className={`h-full ${cs.bar} rounded-full transition-all duration-500`} style={{ width: `${rec.score}%` }} />
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-100">
                    <span className="text-slate-400">Seats: <span className="font-medium text-slate-600">{rec.course.seats}</span></span>
                    <Link href={`/colleges/${rec.college.id}`}
                      className="flex items-center gap-0.5 font-semibold text-sky-600 hover:text-sky-700 transition-colors">
                      Full Profile <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            }) : (
              <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-sm">
                <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <h3 className="font-bold text-base text-slate-700 mb-1">No matches found</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">
                  No courses in our database match that exam and rank. Try a different exam or a better rank.
                </p>
              </div>
            )
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-10 text-center shadow-sm text-slate-400 text-sm">
              Enter your details above and click Predict to see results.
            </div>
          )}
        </div>
      </div>

      {/* Sidebar — 4 cols */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
          <h3 className="font-semibold text-sm text-slate-800 border-b border-slate-100 pb-3">Methodology</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Predictions use audited JoSAA, CAT, and NEET counseling cutoffs for General category seats from recent batches.
          </p>
          <div className="flex flex-col gap-2">
            {[
              { label: 'High Chance',   desc: 'Your score is within the historical cutoff range.', style: 'bg-emerald-100 text-emerald-700' },
              { label: 'Medium Chance', desc: 'Borderline — depends on later round vacancies.',    style: 'bg-amber-100 text-amber-700' },
              { label: 'Low Chance',    desc: 'Score is beyond typical cutoffs for this course.',  style: 'bg-red-100 text-red-700' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-2">
                <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5 whitespace-nowrap ${item.style}`}>{item.label}</span>
                <span className="text-xs text-slate-500">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
        <AlertsFeed />
      </div>
    </div>
  );
}

export default function PredictorPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="bg-slate-900 text-white rounded-xl p-7">
        <h1 className="text-2xl md:text-3xl font-extrabold mb-1">Admission Rank Predictor</h1>
        <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
          Enter your JEE Main, CAT, NEET, or BITSAT score and instantly evaluate matching colleges with probability scores.
        </p>
      </section>
      <Suspense fallback={
        <div className="flex items-center justify-center py-20 bg-white border border-slate-200 rounded-lg">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-sky-500 animate-spin rounded-full" />
        </div>
      }>
        <PredictorContent />
      </Suspense>
    </div>
  );
}
