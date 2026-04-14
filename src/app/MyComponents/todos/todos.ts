import { Component } from '@angular/core';
import { Todo } from '../../Todo';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-todos',
  standalone: true,              // 👈 ADD THIS
  imports: [CommonModule, FormsModule],
  templateUrl: './todos.html',
  styleUrls: ['./todos.css']     // 👈 FIXED
})
export class TodosComponent {
// Delete Todo
deleteTodo(todo: Todo) {
  this.todos = this.todos.filter(t => t.sno !== todo.sno);
}

// Add new todo
newTitle: string = '';
newDesc: string = '';

addTodo() {
  if (!this.newTitle.trim() || !this.newDesc.trim()) {
    return;
  }

  const newTodo: Todo = {
    sno: this.todos.length + 1,
    title: this.newTitle,
    desc: this.newDesc,
    active: true
  };

  this.todos.push(newTodo);

  // reset fields
  this.newTitle = '';
  this.newDesc = '';
}

// Existing todos
todos: Todo[] = [];
constructor(){
  this.todos = [
  {
    sno: 1,
    title: "Learn Angular Basics",
    desc: "Understand components, modules and data binding",
    active: true
  },
  {
    sno: 2,
    title: "Build Todo App",
    desc: "Create add, delete and update functionality",
    active: true
  },
  {
    sno: 3,
    title: "Practice TypeScript",
    desc: "Work on interfaces, classes and strict mode",
    active: false
  },
  {
    sno: 4,
    title: "Learn API Integration",
    desc: "Fetch data using HttpClient in Angular",
    active: true
  },
  {
    sno: 5,
    title: "Revise Concepts",
    desc: "Go through Angular lifecycle hooks and routing",
    active: false
  }
];
}

}

