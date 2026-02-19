import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: nanoid(), text: "hello react" }],
  editTodo: null,
};

export const TodoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({ id: nanoid(), text: action.payload });
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((ele) => ele.id !== action.payload);
    },
    updateTodo: (state, action) => {
      state.todos.push({id: action.payload.id, text:action.payload.text});
      state.editTodo = null; // clear after update
    },
    setEditTodo: (state, action) => {
      state.editTodo = action.payload;
      state.todos = state.todos.filter((ele) => ele.id !== action.payload.id);
    },
    clearEditTodo: (state) => {
      if (state.editTodo && state.editTodo.id && state.editTodo.text) {
        state.todos.push({ id: state.editTodo.id, text: state.editTodo.text });
      }
      state.editTodo = null;
    },
  },
});

export const { addTodo, deleteTodo, updateTodo, setEditTodo, clearEditTodo } =
  TodoSlice.actions;

export default TodoSlice.reducer;
