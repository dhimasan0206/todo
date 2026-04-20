"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createTodo(formData: FormData) {
    const title = formData.get("title") as string;
    const desc = formData.get("desc") as string;
    
    await prisma.todo.create({
        data: {
            title,
            desc: desc ?? "",
            updatedAt: new Date(),
        },
    });

    revalidatePath("/");
    redirect("/");
}

export async function updateTodo(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    const title = formData.get("title") as string;
    const desc = formData.get("desc") as string;
    
    await prisma.todo.update({
        where: { id },
        data: {
            title,
            desc: desc ?? "",
            updatedAt: new Date(),
        },
    });

    revalidatePath("/");
    redirect("/");
}

export async function deleteTodo(formData: FormData) {
    const id = parseInt(formData.get("id") as string);
    
    await prisma.todo.delete({
        where: { id },
    });

    revalidatePath("/");
    redirect("/");
}