const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export async function fetchTodos() {
  const res = await fetch("/api/todos", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch todos");

  const apiTodos = await res.json();

  const localTodos = JSON.parse(localStorage.getItem("todos") || "[]");
  const deletedIds = JSON.parse(localStorage.getItem("deletedIds") || "[]");

  // merge, excluding deleted ones
  const merged = [...apiTodos, ...localTodos].filter(
    (t) => !deletedIds.includes(String(t.id))
  );

  return merged;
}

export async function fetchTodo(id) {
  const res = await fetch(`${baseUrl}/api/todos/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch todo");
  return res.json();
}

export async function createTodo(data) {
  const res = await fetch(`${baseUrl}/api/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create todo");
  return res.json();
}

export async function updateTodo(id, data) {
  const res = await fetch(`${baseUrl}/api/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${baseUrl}/api/todos/${id}`, {
    method: "DELETE",
    
  });
  if (!res.ok) {
    throw new Error("Failed to delete todo");
  }
  if (res.status === 204) {
    return null;
  }
  return res.json();

   
}
