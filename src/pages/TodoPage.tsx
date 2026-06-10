import { useTodos } from '@/hooks/useTodos';
import AddTodoForm from '@/components/AddTodoForm';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import StatsBar from '@/components/StatsBar';
import { CheckCheck } from 'lucide-react';

export default function TodoPage() {
  const {
    todos,
    filter,
    setFilter,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    categories,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    stats,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-violet-50 to-slate-100 py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-2xl bg-violet-600 flex items-center justify-center shadow-lg shadow-violet-200">
            <CheckCheck size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Tasks</h1>
            <p className="text-sm text-slate-500">
              {stats.active === 0 && stats.total > 0
                ? 'All tasks completed 🎉'
                : `${stats.active} task${stats.active !== 1 ? 's' : ''} remaining`}
            </p>
          </div>
        </div>

        {/* Stats */}
        {stats.total > 0 && (
          <StatsBar
            total={stats.total}
            active={stats.active}
            completed={stats.completed}
            onClearCompleted={clearCompleted}
          />
        )}

        {/* Add form */}
        <AddTodoForm onAdd={addTodo} />

        {/* Filters */}
        {stats.total > 0 && (
          <FilterBar
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            categories={categories}
          />
        )}

        {/* List */}
        <div className="space-y-2.5">
          {todos.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto mb-4 rounded-3xl bg-violet-100 flex items-center justify-center">
                <CheckCheck size={28} className="text-violet-400" />
              </div>
              <p className="text-slate-500 font-medium">
                {stats.total === 0 ? 'No tasks yet. Add one above!' : 'No tasks match your filters.'}
              </p>
            </div>
          ) : (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
