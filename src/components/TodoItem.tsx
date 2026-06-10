import { useState } from 'react';
import { Trash2, Pencil, Check, X, Flag, Tag } from 'lucide-react';
import clsx from 'clsx';
import { Todo, Priority } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, priority: Priority, category: string) => void;
};

const priorityColors: Record<Priority, string> = {
  low: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-rose-100 text-rose-700',
};

const priorityDot: Record<Priority, string> = {
  low: 'bg-emerald-400',
  medium: 'bg-amber-400',
  high: 'bg-rose-500',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);

  function handleSave() {
    if (!editText.trim()) return;
    onEdit(todo.id, editText, editPriority, editCategory);
    setEditing(false);
  }

  function handleCancel() {
    setEditText(todo.text);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditing(false);
  }

  if (editing) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-violet-200 p-4">
        <input
          autoFocus
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') handleCancel();
          }}
          className="w-full text-base outline-none mb-3 border-b border-slate-200 pb-2"
        />
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex gap-1">
            {(['low', 'medium', 'high'] as Priority[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setEditPriority(p)}
                className={clsx(
                  'px-2 py-0.5 rounded-full text-xs font-medium border transition-all capitalize',
                  editPriority === p
                    ? 'border-violet-500 bg-violet-50 text-violet-700'
                    : 'border-slate-200 text-slate-400'
                )}
              >
                {p}
              </button>
            ))}
          </div>
          <input
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
            placeholder="Category"
            className="px-2 py-0.5 rounded-full text-xs border border-slate-200 outline-none focus:border-violet-400 w-28"
          />
          <div className="flex gap-2 ml-auto">
            <button
              onClick={handleCancel}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 transition-colors"
            >
              <X size={14} />
            </button>
            <button
              onClick={handleSave}
              className="p-1.5 rounded-full hover:bg-violet-50 text-violet-600 transition-colors"
            >
              <Check size={14} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'group bg-white rounded-2xl shadow-sm border transition-all duration-200 p-4 flex items-start gap-3',
        todo.completed ? 'border-slate-100 opacity-60' : 'border-slate-200 hover:border-violet-200 hover:shadow-md'
      )}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
          todo.completed
            ? 'bg-violet-600 border-violet-600'
            : 'border-slate-300 hover:border-violet-400'
        )}
      >
        {todo.completed && <Check size={11} className="text-white" strokeWidth={3} />}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={clsx(
            'text-sm font-medium leading-relaxed break-words',
            todo.completed ? 'line-through text-slate-400' : 'text-slate-800'
          )}
        >
          {todo.text}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-1.5">
          <span
            className={clsx(
              'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
              priorityColors[todo.priority]
            )}
          >
            <span className={clsx('w-1.5 h-1.5 rounded-full', priorityDot[todo.priority])} />
            <Flag size={10} />
            {todo.priority}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            <Tag size={10} />
            {todo.category}
          </span>
        </div>
      </div>

      <div className="flex-shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setEditing(true)}
          className="p-1.5 rounded-full hover:bg-violet-50 text-slate-400 hover:text-violet-600 transition-colors"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          className="p-1.5 rounded-full hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
