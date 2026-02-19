import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, setEditTodo } from "../features/TodoSlice";

function TodoList() {
  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
          <svg
            className="w-7 h-7 text-white/20"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <p className="text-white/20 text-sm font-medium">No tasks yet</p>
        <p className="text-white/10 text-xs mt-1">
          Add one above to get started
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Count badge */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs text-white/30 uppercase tracking-widest font-medium">
          Tasks
        </span>
        <span className="text-xs bg-violet-500/20 text-violet-300 border border-violet-500/20 rounded-full px-2.5 py-0.5 font-bold">
          {todos.length}
        </span>
      </div>

      <ul className="space-y-2">
        {todos.map((todo, index) => (
          <li
            key={todo.id}
            className="group flex items-center gap-4 px-5 py-4
              bg-white/[0.04] hover:bg-white/[0.07]
              border border-white/[0.06] hover:border-white/[0.12]
              rounded-xl transition-all duration-200"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Checkbox circle */}
            <div className="shrink-0 w-5 h-5 rounded-full border-2 border-white/10 group-hover:border-violet-500/50 transition-colors duration-200" />

            {/* Text */}
            <span className="flex-1 text-sm text-white/70 group-hover:text-white/90 transition-colors duration-200 font-medium truncate">
              {todo.text}
            </span>

            {/* Edit button */}
            <button
              onClick={() =>
                dispatch(setEditTodo({ id: todo.id, text: todo.text }))
              }
            //   disabled={isBeingEdited}
              className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                  text-amber-400 bg-amber-500/10 border border-amber-500/20
                  hover:bg-amber-500 hover:text-white hover:border-amber-400
                  hover:shadow-lg hover:shadow-amber-500/40 hover:scale-110
                  disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100
                  disabled:hover:bg-amber-500/10 disabled:hover:shadow-none
                  active:scale-95 transition-all duration-200"
              aria-label="Edit todo"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>

            {/* Delete button */}
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center
                text-red-400 bg-red-500/10 border border-red-500/20
                hover:bg-red-500 hover:text-white hover:border-red-400
                hover:shadow-lg hover:shadow-red-500/40 hover:scale-110
                active:scale-95
                transition-all duration-200"
              aria-label="Delete todo"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
