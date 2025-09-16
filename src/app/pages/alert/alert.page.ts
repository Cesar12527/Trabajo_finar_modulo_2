import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonButton,
  IonAlert,
  AlertController
} from '@ionic/angular/standalone';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.page.html',
  styleUrls: ['./alert.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonButton,
    IonAlert,
    HeaderComponent,
    HeaderIosComponent
  ]
})
export class AlertPage {

  alertButtons = ['OK'];

  constructor(private alertCtrl: AlertController) {}

  async presentarAlerta() {
    const alert = await this.alertCtrl.create({
      header: 'Alerta desde Controller',
      subHeader: 'Alerta de prueba',
      message: 'Mensaje de prueba desde Alert Controller.',
      buttons: ['Aceptar'],
    });
    await alert.present();
  }

  private alertInputs: any = [
    { placeholder: 'Nombre' },
    {
      placeholder: 'Usuario (max 8 carácteres)',
      attributes: { maxlength: 8 },
    },
    {
      type: 'number',
      placeholder: 'Edad',
      min: 1,
      max: 90,
    },
    {
      type: 'textarea',
      placeholder: 'Acerca de ti...',
    },
  ];

  private btnsAlerta: any = [
    {
      text: 'Cancelar',
      role: 'destructive',
      handler: () => console.log('Alerta cancelada'),
    },
    {
      text: 'OK',
      role: 'confirm',
      handler: () => console.log('Alerta confirmada'),
    },
  ];

  async abrirAlertaForm() {
    const alerta = await this.alertCtrl.create({
      header: 'Formulario',
      inputs: this.alertInputs,
      buttons: this.btnsAlerta,
    });
    await alerta.present();
  }

}
