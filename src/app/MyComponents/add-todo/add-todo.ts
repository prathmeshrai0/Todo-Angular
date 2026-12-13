import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../../Todo';

@Component({
  selector: 'app-add-todo',
  imports: [FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  title: string = '';
  desc: string = '';

  @Input() count!: number;
  @Output() addTodo: EventEmitter<Todo> = new EventEmitter();

  onSubmit() {
    const todo = {
      sno: this.count + 1,
      title: this.title,
      desc: this.desc,
      isActive: false,
    };

    this.addTodo.emit(todo);

    this.title=""
    this.desc=""
  }
}
