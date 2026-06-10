import clsx from 'clsx';
import { CheckCircle2, Circle, LayoutList } from 'lucide-react';

type StatsBarProps = {
  total: number;
  active: number;
  completed: number;
  onClearCompleted: () => void;
};

export default function StatsBar({ total, active, completed, onClearCompleted }: StatsBarProps) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div className="flex gap-4">
          <Stat icon={<LayoutList size={14} />} label="Total" value={total} color="text-violet-600" />
          <Stat icon={<Circle size={14} />} label="Active" value={active} color="text-amber-500" />
          <Stat icon={<CheckCircle2 size={14} />} label="Done" value={completed} color="text-emerald-500" />
        </div>
        {completed > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-xs text-rose-400 hover:text-rose-600 font-medium transition-colors"
          >
            Clear completed
          </button>
        )}
      </div>
      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div
          className={clsx(
            'h-full rounded-full transition-all duration-500',
            percent === 100 ? 'bg-emerald-500' : 'bg-violet-500'
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-right text-xs text-slate-400 mt-1">{percent}% complete</p>
    </div>
  );
}

type StatProps = {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
};

function Stat({ icon, label, value, color }: StatProps) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={clsx(color)}>{icon}</span>
      <span className="text-xs text-slate-500">{label}:</span>
      <span className="text-sm font-semibold text-slate-700">{value}</span>
    </div>
  );
}
