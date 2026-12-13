import { Component, signal } from '@angular/core'; 
import { Navbar } from './MyComponents/navbar/navbar'; 
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cwh-todo-list');
  temp = signal("This is the temp variable ")
  constructor(){
    setTimeout(() => {
      this.temp.set ("Changed man")
    }, 2000);
  }
} 
