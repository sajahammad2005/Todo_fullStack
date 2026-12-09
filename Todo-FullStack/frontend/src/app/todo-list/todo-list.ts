import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoItemComponent } from '../todo-item/todo-item';
import { TodoService } from '../services/todo.service';
import { Todo } from '../models/todo';


@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FormsModule, TodoItemComponent],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css'
})


export class TodoListComponent implements OnInit {

  private service = inject(TodoService);

  newTask = '';

  tasks = signal<Todo[]>([]);

  busy = signal(false);

  error = signal('');

  loaded = signal(false);


  search = signal('');

  filter = signal('all');

  sort = signal('old');

  editingId = signal<number | null>(null);

  editedTitle = '';


  completedCount = computed(() =>
    this.tasks().filter(task => task.completed).length
  );


  visibleTasks = computed(() => {

    const query = this.search().trim().toLowerCase();

    const filter = this.filter();

    const sort = this.sort();


    let result = this.tasks().filter(task => {

      const matchesSearch =
        task.title.toLowerCase().includes(query);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'completed' && task.completed) ||
        (filter === 'active' && !task.completed);

      return matchesSearch && matchesFilter;

    });


    if (sort === 'az') {

      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );

    } else if (sort === 'za') {

      result.sort((a, b) =>
        b.title.localeCompare(a.title)
      );

    } else if (sort === 'new') {

      result.sort((a, b) => b.id - a.id);

    } else {

      result.sort((a, b) => a.id - b.id);

    }

    return result;

  });


  ngOnInit(): void {

    this.loadTasks();

  }


  loadTasks(): void {

    this.busy.set(true);

    this.error.set('');

    this.service.getAll().subscribe({

      next: tasks => {

        this.tasks.set(tasks);

        this.loaded.set(true);

        this.busy.set(false);

      },

      error: () =>
        this.fail('Could not load tasks.')

    });

  }


  addTask(): void {

    const title = this.newTask.trim();

    if (!title || title.length > 255 ||
      this.busy() || !this.loaded()) return;

    this.busy.set(true);

    this.error.set('');

    this.service.add(title).subscribe({

      next: task => {

        this.tasks.update(items => [...items, task]);

        this.newTask = '';

        this.busy.set(false);

      },

      error: () =>
        this.fail('Could not add task.')

    });

  }


  completeTask(task: Todo): void {

    if (this.busy()) return;

    this.busy.set(true);

    this.error.set('');

    this.service.updateStatus(
      task.id, !task.completed
    ).subscribe({

      next: updated => {

        this.tasks.update(items =>
          items.map(t =>
            t.id === updated.id ? updated : t
          )
        );

        this.busy.set(false);

      },

      error: () =>
        this.fail('Could not update task.')

    });

  }


  startEdit(task: Todo): void {

    if (this.busy()) return;

    this.editingId.set(task.id);

    this.editedTitle = task.title;

  }


  cancelEdit(): void {

    this.editingId.set(null);

    this.editedTitle = '';

  }


  saveEdit(): void {

    const id = this.editingId();

    const title = this.editedTitle.trim();

    if (id === null || !title ||
      title.length > 255 || this.busy()) return;

    this.busy.set(true);

    this.error.set('');

    this.service.updateTitle(id, title).subscribe({

      next: updated => {

        this.tasks.update(items =>
          items.map(t =>
            t.id === updated.id ? updated : t
          )
        );

        this.cancelEdit();

        this.busy.set(false);

      },

      error: () =>
        this.fail('Could not save the edited task.')

    });

  }


  deleteTask(id: number): void {

    if (this.busy()) return;

    if (!window.confirm(
      'Are you sure you want to delete this task?'
    )) return;


    this.busy.set(true);

    this.error.set('');

    this.service.delete(id).subscribe({

      next: () => {

        this.tasks.update(items =>
          items.filter(task => task.id !== id)
        );

        if (this.editingId() === id) {

          this.cancelEdit();

        }

        this.busy.set(false);

      },

      error: () =>
        this.fail('Could not delete task.')

    });

  }


  private fail(message: string): void {

    this.error.set(message);

    this.busy.set(false);

  }

}