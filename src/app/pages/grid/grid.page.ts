import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol } from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';

@Component({
  selector: 'app-grid',
  templateUrl: './grid.page.html',
  styleUrls: ['./grid.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, HeaderIosComponent, IonGrid, IonRow, IonCol]
})
export class GridPage implements OnInit {

  title : string = 'Gred';

  constructor() { }

  ngOnInit() {
  }

}
