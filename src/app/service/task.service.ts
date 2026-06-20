import { Injectable } from '@angular/core';
import { Task } from '../interface/task.interface';
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];

  constructor() { }

  getTasks(): Task[] { //Obtener las tareas
    console.log(this.tasks);
    return this.tasks;
  }

  addTask(task: Task): void { //Agregar una tarea
    this.tasks.push(task);
  }

  deleteTask(id: number): void { //Eliminar una tarea
    this.tasks = this.tasks.filter(task => task.id !== id);
  }

  updateTask(task: Task): void { //Actualizar una tarea
    this.tasks = this.tasks.map(t => t.id === task.id ? task : t);
  }
}
