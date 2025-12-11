import { Injectable } from '@angular/core';
import Todo from '../models/Todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private todos: Todo[] = [{ id: 1, name: 'Első feladat', completed: false }];
  public getTodos(): Todo[] {
    return this.todos;
  }

  public addTodo(title: string) {
    if (this.todos.length === 0) {
      this.todos.push({ id: 1, name: title, completed: false });
    } else {
      const nextId = this.todos[this.todos.length - 1].id + 1;
      this.todos.push({ id: nextId, name: title, completed: false });
    }
  }

  public deleteTodo(id: number) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  public toggleCompleted(id: number) {
    const todo = this.todos.find((todo) => todo.id === id);
    todo!.completed = !todo!.completed;
  }
}
