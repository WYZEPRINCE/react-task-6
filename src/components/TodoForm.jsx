"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TodoForm({ initialData, onSubmit, redirect = true }) {
  const [content, setContent] = useState(initialData?.content || "");
  const [completed, setCompleted] = useState(initialData?.completed || false);
  const router = useRouter();

  useEffect(() => {
    if (initialData) {
      setContent(initialData.content || "");
      setCompleted(initialData.completed || false);
    }
  }, [initialData]);

  function handleSubmit(e) {
    e.preventDefault();
    const newTodo = {
      id: initialData?.id || Date.now(),
      content,
      completed,
      date: initialData?.date || new Date().toLocaleDateString(),
    };
    onSubmit(newTodo);

    if (redirect) {
      router.push("/");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-2xl shadow-md space-y-4"
    >
      <input
        type="text"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Enter todo..."
        className="w-full border rounded-xl p-2"
        required
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
        />
        Completed
      </label>
      <button className="w-full bg-blue-500 text-white font-semibold py-2 rounded-xl hover:bg-blue-600">
        Save
      </button>
    </form>
  );
}
