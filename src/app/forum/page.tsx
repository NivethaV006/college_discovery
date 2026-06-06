'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAppStore } from '@/store/appStore';
import { collegesData } from '@/data/colleges';
import AlertsFeed from '@/components/AlertsFeed';
import { MessageSquare, ArrowUp, Send, Plus, Search, Building, HelpCircle } from 'lucide-react';

function ForumContent() {
  const sp = useSearchParams();
  const { user, questions, addQuestion, addAnswer, upvoteQuestion, upvoteAnswer, setAuthModalOpen } = useAppStore();

  const [mounted, setMounted]               = useState(false);
  const [searchTerm, setSearchTerm]         = useState('');
  const [filterCollege, setFilterCollege]   = useState(sp.get('college') || 'All');
  const [expandedId, setExpandedId]         = useState<string | null>(null);
  const [showAskForm, setShowAskForm]       = useState(false);
  const [qTitle, setQTitle]                 = useState('');
  const [qContent, setQContent]             = useState('');
  const [qCollegeId, setQCollegeId]         = useState('');
  const [replyText, setReplyText]           = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
    const h = window.location.hash.slice(1);
    if (h) setExpandedId(h);
  }, []);

  useEffect(() => {
    const c = sp.get('college');
    if (c) setFilterCollege(c);
  }, [sp]);

  const filtered = useMemo(() => {
    let r = [...questions];
    if (filterCollege !== 'All') r = r.filter((q) => q.collegeId === filterCollege);
    if (searchTerm.trim()) {
      const t = searchTerm.toLowerCase();
      r = r.filter((q) => q.title.toLowerCase().includes(t) || q.content.toLowerCase().includes(t));
    }
    return r;
  }, [questions, filterCollege, searchTerm]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { setAuthModalOpen(true); return; }
    const col = collegesData.find((c) => c.id === qCollegeId);
    addQuestion(qTitle, qContent, qCollegeId || undefined, col?.shortName);
    setQTitle(''); setQContent(''); setQCollegeId(''); setShowAskForm(false);
  };

  const handleReply = (e: React.FormEvent, qId: string) => {
    e.preventDefault();
    const text = replyText[qId];
    if (!text?.trim()) return;
    if (!user) { setAuthModalOpen(true); return; }
    addAnswer(qId, text);
    setReplyText((p) => ({ ...p, [qId]: '' }));
  };

  const upvoteQ = (qId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) { setAuthModalOpen(true); return; }
    upvoteQuestion(qId);
  };

  const upvoteA = (qId: string, aId: string) => {
    if (!user) { setAuthModalOpen(true); return; }
    upvoteAnswer(qId, aId);
  };

  const inp = 'w-full px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-400 bg-white';
  const sel  = 'px-2.5 py-2 border border-slate-200 text-xs font-medium bg-white rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 text-slate-700';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

      {/* Left — threads (8 cols) */}
      <div className="lg:col-span-8 flex flex-col gap-5">

        {/* Controls */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-2 relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search discussions…" value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-md text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-200" />
          </div>
          <div className="flex items-center gap-2">
            <select value={filterCollege} onChange={(e) => setFilterCollege(e.target.value)} className={sel}>
              <option value="All">All Universities</option>
              {collegesData.map((c) => <option key={c.id} value={c.id}>{c.shortName}</option>)}
            </select>
            <button
              onClick={() => { if (!user) { setAuthModalOpen(true); return; } setShowAskForm(!showAskForm); }}
              className="flex items-center gap-1.5 px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded transition-all">
              <Plus className="w-3.5 h-3.5" /> Ask Question
            </button>
          </div>
        </div>

        {/* Ask form */}
        {showAskForm && (
          <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-4">
            <h3 className="font-semibold text-sm text-slate-800 border-b border-slate-100 pb-2">New Discussion Thread</h3>
            <form onSubmit={handleAsk} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-500">Question Title</label>
                <input type="text" required placeholder="e.g. Is hostel food good at IIT Delhi?" value={qTitle}
                  onChange={(e) => setQTitle(e.target.value)} className={inp} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-500">University (optional)</label>
                <select value={qCollegeId} onChange={(e) => setQCollegeId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-200">
                  <option value="">No specific university</option>
                  {collegesData.map((c) => <option key={c.id} value={c.id}>{c.shortName}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-slate-500">Details</label>
                <textarea required rows={4} placeholder="Provide context so seniors can answer accurately…"
                  value={qContent} onChange={(e) => setQContent(e.target.value)} className={`${inp} resize-none`} />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowAskForm(false)}
                  className="px-4 py-2 border border-slate-200 rounded text-sm font-medium text-slate-600 hover:bg-slate-50 transition-all">
                  Cancel
                </button>
                <button type="submit"
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded transition-all">
                  Post Question
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Threads */}
        <div className="flex flex-col gap-4">
          {mounted && filtered.length > 0 ? filtered.map((q) => {
            const open = expandedId === q.id;
            return (
              <div key={q.id} id={q.id}
                className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
                {/* Thread header — clickable */}
                <div className="flex items-start gap-3 p-5 cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedId(open ? null : q.id)}>
                  {/* Upvote */}
                  <button onClick={(e) => upvoteQ(q.id, e)}
                    className="flex flex-col items-center p-1.5 border border-slate-200 rounded hover:border-sky-300 hover:bg-sky-50 transition-colors min-w-[36px]">
                    <ArrowUp className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-xs font-bold text-slate-700 mt-0.5">{q.upvotes}</span>
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      {q.collegeName && (
                        <span className="flex items-center gap-0.5 bg-sky-50 border border-sky-100 text-sky-700 text-[10px] font-semibold px-1.5 py-0.5 rounded">
                          <Building className="w-2.5 h-2.5" />{q.collegeName}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">
                        {q.author} · {new Date(q.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-semibold text-slate-900 leading-snug">{q.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{q.content}</p>
                  </div>

                  <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0 self-center">
                    {q.answers.length} {q.answers.length === 1 ? 'reply' : 'replies'}
                  </span>
                </div>

                {/* Expanded thread */}
                {open && (
                  <div className="border-t border-slate-100 px-5 pb-5 pt-4 flex flex-col gap-4">
                    {/* Answers */}
                    {q.answers.length > 0 ? (
                      <div className="flex flex-col gap-3 max-h-72 overflow-y-auto">
                        {q.answers.map((ans) => (
                          <div key={ans.id} className="flex gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <button onClick={() => upvoteA(q.id, ans.id)}
                              className="flex flex-col items-center p-1 border border-slate-200 rounded hover:border-sky-300 hover:bg-sky-50 transition-colors min-w-[30px]">
                              <ArrowUp className="w-3 h-3 text-slate-400" />
                              <span className="text-[10px] font-bold text-slate-600">{ans.upvotes}</span>
                            </button>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                                <span className="font-semibold text-slate-600">{ans.author}</span>
                                <span>{new Date(ans.createdAt).toLocaleDateString()}</span>
                              </div>
                              <p className="text-sm text-slate-700 leading-relaxed">{ans.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 text-center py-4 bg-slate-50 rounded border border-dashed border-slate-200">
                        No replies yet — be the first to answer!
                      </p>
                    )}

                    {/* Reply form */}
                    <form onSubmit={(e) => handleReply(e, q.id)}
                      className="flex gap-2 border-t border-slate-100 pt-4" onClick={(e) => e.stopPropagation()}>
                      <textarea required rows={2} placeholder="Write your answer or advice…"
                        value={replyText[q.id] || ''}
                        onChange={(e) => setReplyText((p) => ({ ...p, [q.id]: e.target.value }))}
                        className="flex-1 px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 resize-none" />
                      <button type="submit"
                        className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-md transition-all self-end">
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            );
          }) : (
            <div className="bg-white border border-slate-200 rounded-lg p-12 text-center shadow-sm">
              <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h3 className="font-bold text-base text-slate-700 mb-1">No discussions found</h3>
              <p className="text-sm text-slate-500">Be the first to start a thread!</p>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar — 4 cols */}
      <div className="lg:col-span-4 flex flex-col gap-5">
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <HelpCircle className="w-4 h-4 text-sky-600" />
            <h3 className="font-semibold text-sm text-slate-800">Forum Guidelines</h3>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Ask questions about hostel life, strictness, grading systems, internship support, and cutoff trends. Keep discussions respectful and factual.
          </p>
        </div>
        <AlertsFeed />
      </div>
    </div>
  );
}

export default function ForumPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="bg-slate-900 text-white rounded-xl p-7">
        <h1 className="text-2xl md:text-3xl font-extrabold mb-1">Q&amp;A Student Forum</h1>
        <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
          Ask seniors, search active threads, and share experiences across engineering, management, and medical institutes.
        </p>
      </section>
      <Suspense fallback={
        <div className="flex items-center justify-center py-20 bg-white border border-slate-200 rounded-lg">
          <div className="w-8 h-8 border-4 border-slate-200 border-t-sky-500 animate-spin rounded-full" />
        </div>
      }>
        <ForumContent />
      </Suspense>
    </div>
  );
}
