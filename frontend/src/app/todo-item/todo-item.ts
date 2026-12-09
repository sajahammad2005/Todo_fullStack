import { Component, input, output } from '@angular/core';
import { Todo } from '../models/todo';


@Component({
  selector: 'app-todo-item',
  standalone: true,
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css'
})


export class TodoItemComponent {

  task = input.required<Todo>();

  busy = input(false);

  toggle = output<Todo>();

  remove = output<number>();

  edit = output<Todo>();


  onToggle(event: Event): void {

    const checkbox = event.target as HTMLInputElement;

    checkbox.checked = this.task().completed;

    this.toggle.emit(this.task());

  }

}