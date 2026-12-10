import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular';

import { RouterLink } from '@angular/router';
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
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    RouterLink,
    HeaderComponent
  ]
})
export class HomePage implements OnInit {

  recommendedTask?: Task;

  totalTasks = 0;
  completedTasks = 0;

  constructor() {}

  ngOnInit() {
    this.findBestTask();
  }

  ionViewWillEnter() {
    this.findBestTask();
  }

  findBestTask() {

    const savedTasks =
      localStorage.getItem('tasks');

    if (!savedTasks) {

      this.totalTasks = 0;
      this.completedTasks = 0;
      this.recommendedTask = undefined;

      return;
    }

    const tasks: Task[] =
      JSON.parse(savedTasks);

    this.totalTasks = tasks.length;

    this.completedTasks =
      tasks.filter(
        task => task.completed
      ).length;

    const unfinishedTasks =
      tasks.filter(
        task => !task.completed
      );

    if (unfinishedTasks.length === 0) {

      this.recommendedTask =
        undefined;

      return;
    }

    unfinishedTasks.sort((a, b) => {

      let urgencyA = 0;
      let urgencyB = 0;

      if (a.dueDate === 'Today') {
        urgencyA = 5;
      } else if (a.dueDate === 'Tomorrow') {
        urgencyA = 3;
      } else if (a.dueDate === 'This Week') {
        urgencyA = 1;
      }

      if (b.dueDate === 'Today') {
        urgencyB = 5;
      } else if (b.dueDate === 'Tomorrow') {
        urgencyB = 3;
      } else if (b.dueDate === 'This Week') {
        urgencyB = 1;
      }

      const scoreA =
        (a.importance * 5) +
        urgencyA -
        a.difficulty;

      const scoreB =
        (b.importance * 5) +
        urgencyB -
        b.difficulty;

      return scoreB - scoreA;
    });

    this.recommendedTask =
      unfinishedTasks[0];
  }

  completeRecommendedTask() {

    if (!this.recommendedTask) {
      return;
    }

    const savedTasks =
      localStorage.getItem('tasks');

    if (!savedTasks) {
      return;
    }

    const tasks: Task[] =
      JSON.parse(savedTasks);

    const task =
      tasks.find(
        t => t.id === this.recommendedTask?.id
      );

    if (task) {
      task.completed = true;
    }

    localStorage.setItem(
      'tasks',
      JSON.stringify(tasks)
    );

    this.findBestTask();
  }

}