import { Component } from '@angular/core';
import {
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
  importance: number;
  difficulty: number;
  estimatedMinutes: number;
  dueDate: string;
  completed: boolean;
}

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  imports: [
    CommonModule,
    FormsModule,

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

  title = '';
  importance = 3;
  difficulty = 3;
  estimatedMinutes = 30;
  dueDate = '';

  constructor() {
    this.loadTasks();
  }

  addTask() {

    if (!this.title.trim()) {
      return;
    }

    const task: Task = {
      id: Date.now(),
      title: this.title,
      importance: this.importance,
      difficulty: this.difficulty,
      estimatedMinutes: this.estimatedMinutes,
      dueDate: this.dueDate,
      completed: false
    };

    this.tasks.push(task);

    this.title = '';
    this.importance = 3;
    this.difficulty = 3;
    this.estimatedMinutes = 30;
    this.dueDate = '';

    this.saveTasks();
  }

  completeTask(id: number) {

    const task = this.tasks.find(
      task => task.id === id
    );

    if (task) {

      task.completed = true;

      this.saveTasks();

    }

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

      this.tasks =
        JSON.parse(savedTasks);

    }

  }

}