import { Bell, Calendar, Info, Award, AlertTriangle } from 'lucide-react';

interface AlertItem {
  id: string;
  type: 'admission' | 'deadline' | 'system' | 'news';
  title: string;
  description: string;
  date: string;
  isImportant?: boolean;
}

const alertsData: AlertItem[] = [
  {
    id: 'a1',
    type: 'admission',
    title: 'IIT Delhi Admission 2026 Open',
    description: 'B.Tech applications via JoSAA portal starting shortly. Prepare all documents.',
    date: 'June 10, 2026',
    isImportant: true,
  },
  {
    id: 'a2',
    type: 'deadline',
    title: 'BITSAT Slot Booking Closes Soon',
    description: 'Last date to book BITSAT exam center slot is June 15, 2026.',
    date: 'June 05, 2026',
    isImportant: true,
  },
  {
    id: 'a3',
    type: 'system',
    title: 'Multi-College Comparison Live',
    description: 'Compare up to 4 colleges side-by-side with full placement statistics.',
    date: 'System Update',
  },
  {
    id: 'a4',
    type: 'news',
    title: 'CAT 2026 Schedule Released',
    description: 'IIM Bangalore announces CAT 2026 dates. Registration opens in August.',
    date: 'June 02, 2026',
  },
  {
    id: 'a5',
    type: 'admission',
    title: 'AIIMS Delhi MBBS Cutoffs Updated',
    description: 'First round cutoff ranks for 2025/2026 batches added to Predictor database.',
    date: 'May 30, 2026',
  },
];

export default function AlertsFeed() {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col gap-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-1.5">
          <Bell className="w-4 h-4 text-sky-600" />
          Announcements &amp; Alerts
        </h3>
        <span className="bg-sky-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
          Live
        </span>
      </div>

      {/* Alerts list */}
      <div className="flex flex-col gap-3 max-h-[440px] overflow-y-auto pr-0.5">
        {alertsData.map((alert) => {
          let borderColor = 'border-slate-200';
          let dotColor = 'bg-slate-400';
          let IconEl = Info;

          if (alert.type === 'admission') { borderColor = 'border-sky-300';  dotColor = 'bg-sky-500';   IconEl = Award; }
          else if (alert.type === 'deadline') { borderColor = 'border-red-300'; dotColor = 'bg-red-500';   IconEl = Calendar; }
          else if (alert.isImportant) { IconEl = AlertTriangle; }

          return (
            <div key={alert.id} className={`border-l-4 ${borderColor} pl-3 py-2 flex flex-col gap-1 hover:bg-slate-50 rounded-r transition-colors`}>
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-semibold text-slate-800 leading-snug">{alert.title}</span>
                {alert.isImportant && (
                  <span className="bg-red-100 text-red-600 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded whitespace-nowrap">
                    Urgent
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{alert.description}</p>
              <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                <IconEl className="w-3 h-3" />
                {alert.date}
              </span>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="border-t border-slate-100 pt-3">
        <p className="text-xs text-slate-500 mb-2">Need admissions guidance?</p>
        <button className="w-full py-1.5 bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 font-semibold text-xs rounded transition-colors">
          Contact Advisory Cell
        </button>
      </div>
    </div>
  );
}
