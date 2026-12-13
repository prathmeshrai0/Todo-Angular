import { Component } from '@angular/core';
import { Todo } from '../../../Todo';
import { NgFor, NgIf } from '@angular/common';
import { TodoItem } from '../todo-item/todo-item';
import { AddTodo } from '../add-todo/add-todo';

@Component({
  selector: 'app-todos',
  imports: [NgFor, TodoItem, AddTodo, NgIf],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  todos: Todo[] = [];

  constructor() {
    let localItem = localStorage.getItem('todos');

    if (localItem != null) this.todos = JSON.parse(localItem);
  }

  sortTodos(){
    this.todos.sort((a:Todo,b:Todo)=>{
      return Number(a.isActive) - Number(b.isActive);
    }) 
  }

  parentTodoDelete(todo: Todo) {
    // accepting deleting req

    let index: number = this.todos.indexOf(todo);

    if (index != -1) this.todos.splice(index, 1);

    localStorage.setItem('todos', JSON.stringify(this.todos));
  }

  parentTodoAdd(todo: Todo) {
    this.todos.push(todo);
    this.sortTodos()
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
  parentTodoActive(todo: Todo) {
    // event is actually a passed object only ,in this case its todo only

    let ind = this.todos.indexOf(todo);

    this.todos[ind] = todo;

    this.sortTodos()
    
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
}
