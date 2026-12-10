import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular';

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
  selector: 'app-decide',
  standalone: true,
  templateUrl: './decide.page.html',
  styleUrls: ['./decide.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    HeaderComponent,
    RouterLink
  ]
})
export class DecidePage {

  recommendedTask?: Task;

  constructor() {}

  chooseTask() {

    const savedTasks =
      localStorage.getItem('tasks');

    if (!savedTasks) {
      return;
    }

    const tasks: Task[] =
      JSON.parse(savedTasks);

    const unfinishedTasks =
      tasks.filter(
        task => !task.completed
      );

    if (unfinishedTasks.length === 0) {
      return;
    }

    unfinishedTasks.sort((a, b) => {

      const scoreA =
        (a.importance * 5)
        - a.difficulty;

      const scoreB =
        (b.importance * 5)
        - b.difficulty;

      return scoreB - scoreA;
    });

    this.recommendedTask =
      unfinishedTasks[0];
  }

  chooseQuickWin() {

    const savedTasks =
      localStorage.getItem('tasks');

    if (!savedTasks) {
      return;
    }

    const tasks: Task[] =
      JSON.parse(savedTasks);

    const unfinishedTasks =
      tasks.filter(
        task => !task.completed
      );

    if (unfinishedTasks.length === 0) {
      return;
    }

    unfinishedTasks.sort((a, b) => {

      return (
        a.estimatedMinutes -
        b.estimatedMinutes
      );

    });

    this.recommendedTask =
      unfinishedTasks[0];
  }

}