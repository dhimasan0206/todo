import { ListView } from '@/components/view/listView';
import { DialogButton } from '@/components/button/DialogButton';
import { prisma } from '@/lib/prisma';
import { CreateTodoForm } from '@/components/form/todo/create';
import { EditTodoForm } from '@/components/form/todo/edit';
import { deleteTodo } from '@/app/actions';
import { Button } from '@/components/ui/button';

export default async function Page() {
  const list = await prisma.todo.findMany({
    select: {
      id: true,
      title: true,
      desc: true,
    },
  });

  return (
    <main>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Todo List</h1>
          <DialogButton
            trigger="Add Todo"
            title="Create New Todo"
          >
            <CreateTodoForm />
          </DialogButton>
        </div>
        <ListView
          items={list}
          renderItem={(item) => (
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <div className="flex gap-2">
                <DialogButton
                  trigger="Edit"
                  title="Edit Todo"
                >
                  <EditTodoForm todo={item} />
                </DialogButton>
                <form action={deleteTodo}>
                  <input type="hidden" name="id" value={item.id} />
                  <Button type="submit" variant="destructive" size="sm">Delete</Button>
                </form>
              </div>
            </div>
          )}
        />
    </main>
  );
}