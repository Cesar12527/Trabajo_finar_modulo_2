import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonAvatar, IonChip, IonLabel, IonItem, IonList, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.page.html',
  styleUrls: ['./avatar.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderIosComponent, IonAvatar,  IonChip, IonLabel, IonItem, IonList,  IonToolbar, IonButtons, IonBackButton]
})
export class AvatarPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
