import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, updateTodo, clearEditTodo } from "../features/TodoSlice";

function AddTodo() {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();
  const editTodo = useSelector((state) => state.todo.editTodo);

  // When editTodo changes, pre-fill the input
  useEffect(() => {
    if (editTodo) setInput(editTodo.text);
    else setInput("");
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editTodo) {
      dispatch(updateTodo({ id: editTodo.id, text: input.trim() }));
    } else {
      dispatch(addTodo(input.trim()));
    }
    setInput("");
  };

  const handleCancel = () => {
    dispatch(clearEditTodo());
    setInput("");
  };

  const isEditing = Boolean(editTodo);

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div
        className={`flex gap-3 p-2 bg-white/5 border rounded-2xl backdrop-blur-sm transition-all duration-300
          ${
            isEditing
              ? "border-amber-500/50 bg-amber-500/[0.05] focus-within:border-amber-400/70"
              : "border-white/10 focus-within:border-violet-500/50 focus-within:bg-white/[0.07]"
          }`}
      >
        {/* Icon */}
        <div className="flex items-center pl-2">
          {isEditing ? (
            <svg
              className="w-4 h-4 text-amber-400/60"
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
          ) : (
            <svg
              className="w-4 h-4 text-white/20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          )}
        </div>

        <input
          type="text"
          className="flex-1 bg-transparent text-white placeholder-white/20 text-sm outline-none py-3 pr-2 font-medium"
          placeholder={isEditing ? "Edit your task..." : "Add a new task..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        {/* Cancel button — only in edit mode */}
        {isEditing && (
          <button
            type="button"
            onClick={handleCancel}
            className="shrink-0 px-4 py-2.5 rounded-xl text-sm font-bold
              text-white/40 hover:text-white/70
              border border-white/10 hover:border-white/20
              transition-all duration-150"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={!input.trim()}
          className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold text-white
            disabled:opacity-30 disabled:cursor-not-allowed
            hover:opacity-90 active:scale-95
            transition-all duration-150 shadow-lg
            ${
              isEditing
                ? "bg-gradient-to-r from-amber-500 to-orange-500 shadow-amber-500/20"
                : "bg-gradient-to-r from-violet-500 to-cyan-500 shadow-violet-500/20"
            }`}
        >
          {isEditing ? "Update" : "Add"}
        </button>
      </div>

      {/* Editing hint */}
      {isEditing && (
        <p className="mt-2 ml-3 text-xs text-amber-400/50">
          Editing task — make your changes and press Update
        </p>
      )}
    </form>
  );
}

export default AddTodo;
