import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/angular';

import { HeaderComponent } from '../header/header.component';
import { RouterLink } from '@angular/router';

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
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.page.html',
  styleUrls: ['./stats.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    HeaderComponent,
    RouterLink
  ]
})
export class StatsPage {

  tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  loadTasks() {

    const savedTasks =
      localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }

  }

  get completedCount(): number {

    return this.tasks.filter(
      task => task.completed
    ).length;

  }

  get pendingCount(): number {

    return this.tasks.filter(
      task => !task.completed
    ).length;

  }

  get completionRate(): number {

    if (this.tasks.length === 0) {
      return 0;
    }

    return Math.round(
      (this.completedCount /
      this.tasks.length) * 100
    );

  }

}