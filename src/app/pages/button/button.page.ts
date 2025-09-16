import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton, IonIcon, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';

import { addIcons } from 'ionicons';
import {  heart, logoApple, settingsSharp, star, add } from 'ionicons/icons';

@Component({
  selector: 'app-button',
  templateUrl: './button.page.html',
  styleUrls: ['./button.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonButton,

    HeaderIosComponent,
    IonIcon,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton
  ]
})
export class ButtonPage implements OnInit {
  constructor() {
    addIcons({add,heart,star,logoApple,settingsSharp});
  }
  ngOnInit() {}
}
