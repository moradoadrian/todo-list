import { Component, OnInit } from '@angular/core';
import { TaskService } from '../service/task.service';
import { Task } from '../interface/task.interface';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'task',
  imports: [FormsModule, CommonModule],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent implements OnInit {
  tasks: Task[] = [];
  newTaskTitle: string = '';

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks();
  }


  addTask(): void {
    this.taskService.addTask({
      id: this.taskService.getTasks().length + 1,
      title: this.newTaskTitle,
      completed: false
    });

    this.tasks = this.taskService.getTasks();
    this.newTaskTitle = '';
  }

  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.tasks = this.taskService.getTasks();
  }

  // updateTask(id: number): void {
  //   this.taskService.updateTask({
  //     id: id,
  //     title: this.newTaskTitle,
  //     completed: false
  //   });
  // }
}
