import { todos } from "@/lib/data/todos";
import { NextResponse } from "next/server";

// GET /api/todos/:id
export async function GET(request, { params }) {
  const todo = todos.find((t) => String(t.id) === String(params.id));
  if (!todo) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }
  return NextResponse.json(todo);
}

// PUT /api/todos/:id
export async function PUT(request, { params }) {
  const { content, completed } = await request.json();
  const index = todos.findIndex((t) => String(t.id) === String(params.id));

  if (index === -1) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  todos[index] = {
    ...todos[index],
    content: content ?? todos[index].content,
    completed: completed ?? todos[index].completed,
  };

  return NextResponse.json(todos[index]);
}

// DELETE /api/todos/:id
export async function DELETE(request, { params }) {
  const index = todos.findIndex((t) => String(t.id) === String(params.id));

  if (index === -1) {
    return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  }

  const deleted = todos.splice(index, 1)[0];
  return NextResponse.json(deleted);
}
