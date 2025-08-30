import { todos } from "@/lib/data/todos";
import { NextResponse } from "next/server";

// Get all todos
export async function GET() {
  return NextResponse.json(todos);
}

// Add new todo
export async function POST(request) {
  const body = await request.json();
  const newTodo = {
    id: Date.now().toString(),
    content: body.content,
    completed: false,
    createdAt: new Date(),
  };
  todos.push(newTodo);
  return NextResponse.json(newTodo, { status: 201 });
}
