import { Component } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-decide',
  templateUrl: './decide.page.html',
  styleUrls: ['./decide.page.scss']
})
export class DecidePage {

  recommendedTask?: Task;

  chooseTask() {

    const saved =
      localStorage.getItem('tasks');

    if (!saved) {
      return;
    }

    const tasks: Task[] =
      JSON.parse(saved);

    const unfinished =
      tasks.filter(
        t => !t.completed
      );

    if (unfinished.length === 0) {
      return;
    }

    unfinished.sort((a, b) => {

      const scoreA =
        a.importance * 5 -
        a.difficulty;

      const scoreB =
        b.importance * 5 -
        b.difficulty;

      return scoreB - scoreA;

    });

    this.recommendedTask =
      unfinished[0];

  }

}