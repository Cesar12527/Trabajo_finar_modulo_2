import { Component,inject,  OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenu, IonMenuButton, IonBackButton,  IonList, IonItem, IonLabel, IonItemSliding, IonItemOption, IonItemOptions, IonIcon } from '@ionic/angular/standalone';
import { Platform } from '@ionic/angular';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
import { Data } from 'src/app/services/data';
import { Observable } from 'rxjs';
import { addIcons } from 'ionicons';
import { starOutline, trashOutline } from 'ionicons/icons';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenu, IonMenuButton, IonBackButton, HeaderIosComponent,  IonList, IonItem, IonLabel, IonItemSliding, IonItemOption, IonItemOptions, IonIcon]

})
export class MenuPage implements OnInit {

  isAndroid: boolean;

private dataService = inject(Data);
usuarios?: Observable<any>;
  constructor(private platform: Platform) {
      this.isAndroid = this.platform.is('android');
      addIcons({starOutline,trashOutline});
   }

  ngOnInit() {
     this.usuarios = this.dataService.getUsuarios();
  }

}
