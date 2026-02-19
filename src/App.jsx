import { Provider } from "react-redux";
import { Store } from "./redux/Store";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

function App() {
  return (
    <Provider store={Store}>
      <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow blobs */}
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] rounded-full bg-violet-600 opacity-10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-80px] right-[-80px] w-[300px] h-[300px] rounded-full bg-cyan-500 opacity-10 blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-white/50 tracking-widest uppercase font-medium">
                Redux Toolkit
              </span>
            </div>
            <h1 className="text-5xl font-black text-white tracking-tight leading-none">
              My{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Tasks
              </span>
            </h1>
            <p className="mt-3 text-white/30 text-sm">
              Stay focused. Get things done.
            </p>
          </div>

          <AddTodo />
          <TodoList />
        </div>
      </div>
    </Provider>
  );
}

export default App;