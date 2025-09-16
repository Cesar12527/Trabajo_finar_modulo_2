import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonToolbar, IonTitle, IonList, IonIcon,IonLabel } from '@ionic/angular/standalone';

import { RouterLink } from '@angular/router';
import { IComponente } from 'src/app/models/componentes.model';
import { addIcons } from 'ionicons';
import { accessibilityOutline, alertOutline, cardOutline, carOutline, contractOutline, gridOutline, infiniteOutline, listOutline, menuOutline, radioButtonOnOutline, walletOutline } from 'ionicons/icons';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    RouterLink,
    IonList,
    IonIcon,
    IonLabel
  ]
})
export class InicioPage implements OnInit {

  componentes : IComponente[] = [
    {
       icono: 'alert-outline',
    nombre: 'Alert',
    ruta: '/alert',
    },

    {
       icono: 'contract-outline',
    nombre: 'Action-sheet',
    ruta: '/action-sheet',
    },

    {
      icono: 'radio-button-on-outline',
    nombre: 'Botones',
    ruta: '/button',
    },

    {
      icono: 'accessibility-outline',
    nombre: 'Avatar',
    ruta: '/avatar',
    },

    {
      icono: 'card-outline',
    nombre: 'Card',
    ruta: '/card',
    },

    {
      icono: 'car-outline',
    nombre: 'Fab',
    ruta: '/fab',
    },

    {
      icono: 'grid-outline',
    nombre: 'Grid',
    ruta: '/grid',
    },

    {
      icono: 'infinite-outline',
    nombre: 'Infinite Scroll',
    ruta: '/infinite-scroll',
    },

    {
      icono: 'list-outline',
    nombre: 'Lista',
    ruta: '/lista',
    },

   {
      icono: 'menu-outline',
      nombre: 'Menu',
      ruta: '/menu',

    },
    {
      icono: 'wallet-outline',
      nombre: 'Modal',
      ruta: '/modal',
    }

  ]

  constructor() {
    addIcons({ alertOutline,contractOutline, radioButtonOnOutline, accessibilityOutline, cardOutline,carOutline, gridOutline, infiniteOutline, listOutline, menuOutline, walletOutline });

  }
  ngOnInit() {}
}
