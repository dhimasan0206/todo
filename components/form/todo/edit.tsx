import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { updateTodo } from "@/components/form/todo/actions";

interface Todo {
    id: number;
    title: string;
    desc: string;
}

interface EditTodoFormProps {
    todo: Todo;
}

export function EditTodoForm({ todo }: EditTodoFormProps) {
    return (
        <form action={updateTodo} className="space-y-6">
            <input type="hidden" name="id" value={todo.id} />
            <div className="grid gap-2">
                <Label htmlFor="todo-title">Title</Label>
                <Input
                    id="todo-title"
                    name="title"
                    placeholder="Enter todo title"
                    defaultValue={todo.title}
                    required
                />
            </div>

            <div className="grid gap-2">
                <Label htmlFor="todo-desc">Description</Label>
                <Textarea
                    id="todo-desc"
                    name="desc"
                    placeholder="Enter todo description"
                    defaultValue={todo.desc}
                    required
                />
            </div>

            <div className="flex gap-2">
                <Button type="submit">
                    Update Todo
                </Button>
            </div>
        </form>
    );
}