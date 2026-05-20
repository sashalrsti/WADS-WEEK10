"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState("");

  async function fetchTodos() {
    const res = await fetch("/api/todos");
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  async function addTodo() {
    if (!title.trim()) return;

    await fetch("/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTodos();
  }

  async function toggleTodo(todo: Todo) {
    await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: todo.title,
        completed: !todo.completed,
      }),
    });

    fetchTodos();
  }

  async function deleteTodo(id: string) {
    await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    fetchTodos();
  }

  async function saveEdit(todo: Todo) {
    await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: editingTitle,
        completed: todo.completed,
      }),
    });

    setEditingId(null);
    setEditingTitle("");

    fetchTodos();
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8">
        
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Todo App
          </h1>

          <p className="text-slate-300 mt-2">
            Organize your tasks beautifully.
          </p>
        </div>

        <div className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 bg-white/10 border border-white/10 text-white placeholder:text-slate-400 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={addTodo}
            className="bg-blue-600 hover:bg-blue-500 transition-all text-white font-medium px-6 rounded-2xl shadow-lg"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">
          {todos.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              No tasks yet.
            </div>
          )}

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="group bg-white/5 border border-white/10 rounded-2xl px-5 py-4 flex items-center justify-between hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-4 flex-1">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
                  className="w-5 h-5 accent-blue-500"
                />

                {editingId === todo.id ? (
                  <input
                    value={editingTitle}
                    onChange={(e) =>
                      setEditingTitle(e.target.value)
                    }
                    className="flex-1 bg-slate-900/70 border border-slate-700 text-white rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p
                    className={`text-lg transition-all ${
                      todo.completed
                        ? "line-through text-slate-500"
                        : "text-white"
                    }`}
                  >
                    {todo.title}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 ml-4">
                {editingId === todo.id ? (
                  <button
                    onClick={() => saveEdit(todo)}
                    className="bg-green-500/20 hover:bg-green-500/30 text-green-300 px-4 py-2 rounded-xl transition-all"
                  >
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(todo.id);
                      setEditingTitle(todo.title);
                    }}
                    className="bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-4 py-2 rounded-xl transition-all"
                  >
                    Edit
                  </button>
                )}

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="bg-red-500/20 hover:bg-red-500/30 text-red-300 px-4 py-2 rounded-xl transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}