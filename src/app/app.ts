import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodosComponent } from './MyComponents/todos/todos'; // 👈 ADD THIS

@Component({
  selector: 'app-root',
  standalone: true, 
imports: [TodosComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyFirstApp');
}