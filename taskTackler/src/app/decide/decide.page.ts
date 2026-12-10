import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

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

import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-decide',
  templateUrl: './decide.page.html',
  styleUrls: ['./decide.page.scss'],
  standalone: true,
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
    HeaderComponent
  ]
})
export class DecidePage {

  recommendedTask = {
    title: 'Study for INF 133',
    importance: 5,
    difficulty: 3,
    estimatedMinutes: 45
  };

}