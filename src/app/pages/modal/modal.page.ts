import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, IonItem, IonModal,IonInput } from '@ionic/angular/standalone';
import { OverlayEventDetail } from '@ionic/core/components';
import { HeaderComponent } from 'src/app/components/header/header.component';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
@Component({
  selector: 'app-modal',
  templateUrl: './modal.page.html',
  styleUrls: ['./modal.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,  FormsModule, IonButton, IonButtons, IonInput, IonItem, IonModal, HeaderComponent, HeaderIosComponent]
})
export class ModalPage implements OnInit {
  title : string = 'Modal';
 @ViewChild(IonModal) modal!: IonModal;

  mensaje = '';
  nombre!: string;

  cancelar() {
    this.modal.dismiss(null, 'cancelar');
  }

  confirmar() {
    this.modal.dismiss(this.nombre, 'confirmar');
  }

  onWillDismiss(event: CustomEvent<OverlayEventDetail>) {

    if (event.detail.role === 'confirmar') {
      this.mensaje = `Hola, ${event.detail.data}!`;
    }
  }
  constructor() { }

  ngOnInit() {
  }

}
