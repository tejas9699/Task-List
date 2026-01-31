import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 newTask: string = '';
 tasks: string[] = ['Study', 'Interview preparation'];

 addTask() {
  if(this.newTask.trim() !==''){
 this.tasks.push(this.newTask);
 this.newTask = '';
  }
 }

 deleteTask(index:number) {
  this.tasks.splice(index, 1);
 }
}
