"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TodoForm from "@/components/TodoForm";
import { fetchTodo } from "@/utils/helper";

export default function TodoDetail({ params }) {
  const [todo, setTodo] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function loadTodo() {
      try {
        const localTodos = JSON.parse(localStorage.getItem("todos") || "[]");
        const foundLocal = localTodos.find((t) => String(t.id) === params.id);

        if (foundLocal) {
          setTodo(foundLocal);
        } else {
          const apiTodo = await fetchTodo(params.id);
          if (apiTodo) {
            setTodo({
              ...apiTodo,
              date: new Date().toLocaleDateString(),
            });
          } else {
            setTodo(null);
          }
        }
      } catch (err) {
        console.error("Error loading todo:", err);
        setTodo(null);
      }
    }

    loadTodo();
  }, [params.id]);

  function handleUpdate(updatedTodo) {
    const saved = JSON.parse(localStorage.getItem("todos") || "[]");
    const exists = saved.find((t) => String(t.id) === String(updatedTodo.id));

    let updated;
    if (exists) {
      updated = saved.map((t) =>
        String(t.id) === String(updatedTodo.id) ? updatedTodo : t
      );
    } else {
      updated = [...saved, updatedTodo];
    }

    localStorage.setItem("todos", JSON.stringify(updated));
    router.push("/");
  }

  async function handleDelete() {
    try {
      // delete from API
      await fetch(`/api/todos/${params.id}`, {
        method: "DELETE",
      });

      // delete from localStorage
      const saved = JSON.parse(localStorage.getItem("todos") || "[]");
      const updated = saved.filter((t) => String(t.id) !== String(params.id));
      localStorage.setItem("todos", JSON.stringify(updated));

      router.push("/"); // redirect to homepage
    } catch (err) {
      console.error("Failed to delete todo:", err);
    }
  }

  if (!todo) return <p className="p-4 text-red-500">Todo not found</p>;

  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Todo</h1>
      {/* ✅ TodoForm now works with `content` instead of `title` */}
      <TodoForm initialData={todo} onSubmit={handleUpdate} />
    </main>
  );
}
