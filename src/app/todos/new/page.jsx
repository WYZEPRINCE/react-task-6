"use client";
import { useRouter } from "next/navigation";
import TodoForm from "@/components/TodoForm";
import { createTodo } from "@/utils/helper";

export default function NewTodo() {
  const router = useRouter();

  async function handleCreate(newTodo) {
    try {
      await createTodo(newTodo); // ✅ Call API instead of localStorage
      router.push("/"); // Redirect back to home
    } catch (error) {
      console.error("Failed to create todo", error);
    }
  }

  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">New Todo</h1>
      <TodoForm onSubmit={handleCreate} />
    </main>
  );
}
