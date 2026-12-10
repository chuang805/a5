import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonItem,
  IonInput,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../header/header.component';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonItem,
    IonInput,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    HeaderComponent
  ]
})
export class TasksPage {

  tasks: Task[] = [];

  newTask = '';

  constructor() {
    this.loadTasks();
  }

  addTask() {

    if (!this.newTask.trim()) {
      return;
    }

    const task: Task = {
      id: Date.now(),
      title: this.newTask,
      completed: false
    };

    this.tasks.push(task);

    this.newTask = '';

    this.saveTasks();
  }

  completeTask(id: number) {

    this.tasks = this.tasks.map(task => {

      if (task.id === id) {
        return {
          ...task,
          completed: true
        };
      }

      return task;
    });

    this.saveTasks();
  }

  deleteTask(id: number) {

    this.tasks = this.tasks.filter(
      task => task.id !== id
    );

    this.saveTasks();
  }

  saveTasks() {

    localStorage.setItem(
      'tasks',
      JSON.stringify(this.tasks)
    );

  }

  loadTasks() {

    const savedTasks =
      localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }

  }

}