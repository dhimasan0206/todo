import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createTodo } from "@/components/form/todo/actions";

export function CreateTodoForm() {
    return (
        <form action={createTodo} className="space-y-6">
            <div className="grid gap-2">
                <Label htmlFor="todo-title">Title</Label>
                <Input
                    id="todo-title"
                    name="title"
                    placeholder="Enter todo title"
                    required
                />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="todo-desc">Description</Label>
                <Textarea
                    id="todo-desc"
                    name="desc"
                    placeholder="Enter todo description"
                    required
                />
            </div>

            <div className="flex gap-2">
                <Button type="submit">
                    Create Todo
                </Button>
            </div>
        </form>
    );
}