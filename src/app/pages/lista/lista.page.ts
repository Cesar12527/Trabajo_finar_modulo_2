import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, IonLabel, IonItemSliding, IonItemOption, IonItemOptions, IonIcon } from '@ionic/angular/standalone';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { Data } from 'src/app/services/data';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { starOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-lista',
  templateUrl: './lista.page.html',
  styleUrls: ['./lista.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, HeaderIosComponent, IonList, IonItem, IonLabel, IonItemSliding, IonItemOption, IonItemOptions, IonIcon]
})
export class ListaPage implements OnInit {
title : string = 'List';
private dataService = inject(Data);
usuarios?: Observable<any>;
  constructor() {
    addIcons({starOutline,trashOutline});
  }

  ngOnInit() {
    this.usuarios = this.dataService.getUsuarios();
  }

}
