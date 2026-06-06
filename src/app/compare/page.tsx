'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/store/appStore';
import { collegesData, College } from '@/data/colleges';
import RatingStars from '@/components/RatingStars';
import AlertsFeed from '@/components/AlertsFeed';
import { GitCompare, Plus, Trash2, ArrowUpRight } from 'lucide-react';

export default function ComparePage() {
  const { compareList, toggleCompareCollege, clearCompareList } = useAppStore();
  const [mounted, setMounted]         = useState(false);
  const [selectedToAdd, setSelectedToAdd] = useState('');

  useEffect(() => { setMounted(true); }, []);

  const compared = useMemo(() => {
    if (!mounted) return [];
    return compareList.map((id) => collegesData.find((c) => c.id === id)).filter((c): c is College => !!c);
  }, [compareList, mounted]);

  const available = useMemo(() => collegesData.filter((c) => !compareList.includes(c.id)), [compareList]);

  const highlights = useMemo(() => {
    if (compared.length < 2) return null;
    let lowestFeeId = '', minFee = Infinity, topPackageId = '', maxPkg = -1, topRatingId = '', maxRating = -1;
    compared.forEach((c) => {
      if (c.fees < minFee)                   { minFee = c.fees; lowestFeeId = c.id; }
      if (c.placement.avgPackage > maxPkg)   { maxPkg  = c.placement.avgPackage; topPackageId = c.id; }
      if (c.rating > maxRating)              { maxRating = c.rating; topRatingId = c.id; }
    });
    return { lowestFeeId, topPackageId, topRatingId };
  }, [compared]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedToAdd || compareList.length >= 4) return;
    toggleCompareCollege(selectedToAdd);
    setSelectedToAdd('');
  };

  const sel = 'px-2.5 py-2 border border-slate-200 text-xs font-medium bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 text-slate-700';

  const SLOTS = 4;

  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <section className="bg-slate-900 text-white rounded-xl p-7 flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-extrabold">Side-by-Side College Comparison</h1>
        <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
          Evaluate fees, placements, ratings and location. Best values are highlighted automatically.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Main comparison — 8 cols */}
        <div className="lg:col-span-8 flex flex-col gap-5">

          {/* Controls */}
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-wrap justify-between items-center gap-3">
            <form onSubmit={handleAdd} className="flex items-center gap-2 flex-1 max-w-sm">
              <select value={selectedToAdd} onChange={(e) => setSelectedToAdd(e.target.value)} className={`flex-1 ${sel}`}>
                <option value="">— Add a college to compare —</option>
                {available.map((c) => <option key={c.id} value={c.id}>{c.shortName} ({c.type})</option>)}
              </select>
              <button type="submit" disabled={!selectedToAdd || compared.length >= 4}
                className="flex items-center gap-1.5 px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded disabled:opacity-40 transition-all">
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>
            {compared.length > 0 && (
              <button onClick={clearCompareList}
                className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all">
                <Trash2 className="w-3.5 h-3.5" /> Clear All
              </button>
            )}
          </div>

          {/* Table */}
          {compared.length > 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400 w-[140px] bg-slate-50">
                      Factor
                    </th>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      return (
                        <th key={i} className="p-4 text-left align-top">
                          {c ? (
                            <div className="flex flex-col gap-1 relative group pr-6">
                              <button onClick={() => toggleCompareCollege(c.id)}
                                className="absolute top-0 right-0 p-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                              <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded w-fit">{c.type}</span>
                              <span className="font-bold text-slate-900 text-sm leading-snug">{c.shortName}</span>
                              <Link href={`/colleges/${c.id}`} className="text-[10px] text-sky-600 hover:underline flex items-center gap-0.5">
                                Profile <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          ) : (
                            <span className="text-xs text-slate-300 font-medium">Empty slot</span>
                          )}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {/* Rating */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Rating</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      const best = highlights?.topRatingId === c?.id;
                      return (
                        <td key={i} className="p-4">
                          {c ? (
                            <div className="flex flex-col gap-1">
                              <RatingStars rating={c.rating} />
                              {best && <span className="text-[10px] bg-sky-100 text-sky-700 font-semibold px-1.5 py-0.5 rounded w-fit">Top Rated</span>}
                            </div>
                          ) : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Fees */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Annual Fee</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      const best = highlights?.lowestFeeId === c?.id;
                      return (
                        <td key={i} className="p-4">
                          {c ? (
                            <div className="flex flex-col gap-1">
                              <span className="font-semibold text-slate-800">
                                {c.fees >= 100000 ? `₹${(c.fees/100000).toFixed(1)} L` : `₹${c.fees.toLocaleString('en-IN')}`}
                              </span>
                              {best && <span className="text-[10px] bg-emerald-100 text-emerald-700 font-semibold px-1.5 py-0.5 rounded w-fit">Lowest Fee</span>}
                            </div>
                          ) : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Avg Package */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Avg Package</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      const best = highlights?.topPackageId === c?.id;
                      return (
                        <td key={i} className="p-4">
                          {c ? (
                            <div className="flex flex-col gap-1">
                              <span className="font-semibold text-emerald-600">{c.placement.avgPackage} LPA</span>
                              {best && <span className="text-[10px] bg-sky-100 text-sky-700 font-semibold px-1.5 py-0.5 rounded w-fit">Highest Avg</span>}
                            </div>
                          ) : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Highest Package */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Highest CTC</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      return (
                        <td key={i} className="p-4">
                          {c ? <span className="font-semibold text-slate-800">{c.placement.highestPackage} LPA</span> : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Location */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Location</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      return (
                        <td key={i} className="p-4 text-slate-600 text-sm">
                          {c ? `${c.location.city}, ${c.location.state}` : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Exams */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Exams</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      return (
                        <td key={i} className="p-4 text-slate-600 text-sm">
                          {c ? c.exams.join(', ') : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Recruiters */}
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 text-xs font-semibold text-slate-500 bg-slate-50/50">Top Recruiters</td>
                    {Array.from({ length: SLOTS }).map((_, i) => {
                      const c = compared[i];
                      return (
                        <td key={i} className="p-4 text-slate-500 text-xs">
                          {c ? c.placement.topRecruiters.join(', ') : <span className="text-slate-300">—</span>}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-sm">
              <GitCompare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-base text-slate-700 mb-1">No colleges selected</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto mb-4">
                Use the selector above or click Compare on any college listing to get started.
              </p>
              <Link href="/" className="px-4 py-2 bg-sky-600 text-white text-xs font-semibold rounded hover:bg-sky-700 transition-all inline-block">
                Browse Colleges
              </Link>
            </div>
          )}
        </div>

        {/* Sidebar — 4 cols */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <GitCompare className="w-4 h-4 text-sky-600" />
              <h3 className="font-semibold text-sm text-slate-800">How It Works</h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Select up to 4 colleges. We automatically highlight the best values:
            </p>
            <ul className="text-xs text-slate-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5">Lowest Fee</span>
                <span className="text-slate-500">Most affordable tuition among selected colleges.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-sky-100 text-sky-700 text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5">Highest Avg</span>
                <span className="text-slate-500">Best average placement package.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="bg-sky-100 text-sky-700 text-[10px] font-semibold px-1.5 py-0.5 rounded mt-0.5">Top Rated</span>
                <span className="text-slate-500">Highest overall student rating.</span>
              </li>
            </ul>
          </div>
          <AlertsFeed />
        </div>
      </div>
    </div>
  );
}
