import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from '../../../Todo';

@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css',
})
export class TodoItem {

  @Input() todo!: Todo; //  property binding  

  @Output() todoDelete:EventEmitter<Todo> = new EventEmitter(); // event emmiter
  @Output() todoActive:EventEmitter<Todo> = new EventEmitter(); // event emmiter


  deleteTodo(todo:Todo) {
    // sending delete req from child to parent

    
    this.todoDelete.emit(todo)
  }

  onCheckBoxClick(todo:Todo){
    todo.isActive=!todo.isActive;
    this.todoActive.emit(todo)
  }
}
