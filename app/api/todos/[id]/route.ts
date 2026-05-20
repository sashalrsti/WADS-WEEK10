import { prisma } from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await req.json();

  const updatedTodo = await prisma.todo.update({
    where: {
      id,
    },
    data: {
      completed: body.completed,
      title: body.title,
    },
  });

  return NextResponse.json(updatedTodo);
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  await prisma.todo.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    message: "Todo deleted",
  });
}