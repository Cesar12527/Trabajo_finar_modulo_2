import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonItem, IonLabel, IonIcon,IonFab,
  IonFabButton, IonFabList , IonGrid, IonRow, IonCol} from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
import { addIcons } from 'ionicons';
import { add, document, colorPalette, globe, logoGoogle, logoTiktok } from 'ionicons/icons';

@Component({
  selector: 'app-fab',
  templateUrl: './fab.page.html',
  styleUrls: ['./fab.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, HeaderComponent,
        HeaderIosComponent, IonList, IonItem, IonLabel,  IonFab,
    IonFabButton,
    IonIcon, IonFabList, IonGrid, IonRow, IonCol]
})
export class FabPage implements OnInit {
title : string = 'Floating Action Buton';

countries: string[] = ['Argentina', 'Brasil', 'Colombia', 'Ecuador', 'Paraguay', 'Perú', 'Uruguay', 'Venezuela', 'Chile', 'Bolivia', 'Surinam', 'Guyana', 'Guayana Francesa', 'México', 'Estados Unidos', 'Canadá', 'Cuba', 'República Dominicana', 'Puerto Rico', 'Costa Rica', 'El Salvador', 'Guatemala', 'Honduras', 'Nicaragua', 'Panamá', 'España', 'Francia', 'Alemania', 'Italia', 'Portugal', 'Reino Unido', 'Rusia', 'China', 'Japón', 'India', 'Australia', 'Nueva Zelanda', 'Sudáfrica', 'Egipto', 'Marruecos', 'Argelia', 'Nigeria', 'Kenia', 'Tanzania', 'Ghana'];
  constructor() {
    addIcons({add,logoGoogle,colorPalette,globe,logoTiktok,document});
   }

  ngOnInit() {
  }

}
