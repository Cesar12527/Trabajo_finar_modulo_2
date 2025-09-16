import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonItem, IonLabel, IonIcon, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { addIcons } from 'ionicons';
import { calendarNumberOutline, pinOutline, ticketOutline } from 'ionicons/icons';
@Component({
  selector: 'app-card',
  templateUrl: './card.page.html',
  styleUrls: ['./card.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule,  HeaderComponent,
      HeaderIosComponent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonItem, IonLabel, IonIcon, IonGrid, IonRow, IonCol]
})
export class CardPage implements OnInit {
title : string = 'Card';
  constructor() {
    addIcons({pinOutline,ticketOutline, calendarNumberOutline});
  }

  ngOnInit() {
  }

}
