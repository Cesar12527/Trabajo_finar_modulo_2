import { Component, Input, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle } from '@ionic/angular/standalone';

@Component({
  selector: 'app-header-ios',
  templateUrl: './header-ios.component.html',
  styleUrls: ['./header-ios.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle]
})
export class HeaderIosComponent {

  @Input() titulo: string = '';
  constructor() { }

}
