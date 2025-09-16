import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonButton,
  IonActionSheet,
  ActionSheetController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { addCircleOutline, createOutline, trashOutline, closeOutline } from 'ionicons/icons';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';


@Component({
  selector: 'app-action-sheet',
  templateUrl: './action-sheet.page.html',
  styleUrls: ['./action-sheet.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonButton,
    IonActionSheet,
    CommonModule,
    FormsModule,
    HeaderComponent,
    HeaderIosComponent,
  ],
})
export class ActionSheetPage {
  constructor(private actionSheetCtrl: ActionSheetController) {
    addIcons({ addCircleOutline, createOutline, trashOutline, closeOutline });
  }

  public actionSheetButtons = [
    {
      text: 'Eliminar',
      role: 'destructive',
      data: {
        action: 'delete',
      },
    },
    {
      text: 'Compartir',
      data: {
        action: 'share',
      },
    },
    {
      text: 'Cancelar',
      role: 'cancel',
      data: {
        action: 'cancel',
      },
    },
  ];

  async presentActionSheet() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Seleccione una opción',
      subHeader: 'Subtítulo',
      buttons: [
        {
          text: 'Crear nuevo',
          icon: 'add-circle-outline',
          data: {
            action: 'create',
          },
        },
        {
          text: 'Editar',
          icon: 'create-outline',
          data: {
            action: 'edit',
          },
        },
        {
          text: 'Eliminar',
          icon: 'trash-outline',
          role: 'destructive',
          data: {
            action: 'delete',
          },
        },
        {
          text: 'Cancelar',
          icon: 'close-outline',
          role: 'cancel',
          data: {
            action: 'cancel',
          },
        },
      ],
      backdropDismiss: false,
    });

    await actionSheet.present();
  }
}
