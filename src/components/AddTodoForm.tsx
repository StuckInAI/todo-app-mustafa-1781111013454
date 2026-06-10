import { useState } from 'react';
import { Plus, Tag, Flag } from 'lucide-react';
import clsx from 'clsx';
import { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority, category: string) => void;
};

const priorityOptions: { value: Priority; label: string; color: string }[] = [
  { value: 'low', label: 'Low', color: 'text-emerald-500' },
  { value: 'medium', label: 'Medium', color: 'text-amber-500' },
  { value: 'high', label: 'High', color: 'text-rose-500' },
];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('');
  const [expanded, setExpanded] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority, category);
    setText('');
    setPriority('medium');
    setCategory('');
    setExpanded(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 mb-6"
    >
      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-600 hover:bg-violet-700 text-white flex items-center justify-center transition-colors"
        >
          <Plus size={18} />
        </button>
        <input
          type="text"
          placeholder="Add a new task…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          className="flex-1 text-base outline-none placeholder-slate-400 bg-transparent"
        />
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="text-slate-400 hover:text-violet-600 transition-colors text-xs font-medium"
        >
          {expanded ? 'Less' : 'Options'}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <Flag size={12} /> Priority
            </label>
            <div className="flex gap-2">
              {priorityOptions.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={clsx(
                    'px-3 py-1 rounded-full text-xs font-medium border transition-all',
                    priority === p.value
                      ? 'border-violet-500 bg-violet-50 text-violet-700'
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 flex items-center gap-1">
              <Tag size={12} /> Category
            </label>
            <input
              type="text"
              placeholder="e.g. Work, Personal…"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-1 rounded-full text-xs border border-slate-200 outline-none focus:border-violet-400 transition-colors w-44"
            />
          </div>
        </div>
      )}
    </form>
  );
}
