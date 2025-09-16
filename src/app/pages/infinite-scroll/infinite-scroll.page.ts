import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonLabel, IonItem, IonInfiniteScroll, IonInfiniteScrollContent } from '@ionic/angular/standalone';
import { HeaderIosComponent } from 'src/app/components/header-ios/header-ios.component';
import { HeaderComponent } from 'src/app/components/header/header.component';

@Component({
  selector: 'app-infinite-scroll',
  templateUrl: './infinite-scroll.page.html',
  styleUrls: ['./infinite-scroll.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, HeaderComponent, HeaderIosComponent, IonList, IonLabel, IonItem, IonInfiniteScroll, IonInfiniteScrollContent]
})
export class InfiniteScrollPage implements OnInit {
title : string = 'Infinite Scroll';
estaHabilitado:boolean=false
@ViewChild(IonInfiniteScroll) infinite_scroll! : IonInfiniteScroll;

data: any = Array(20);

constructor() { }

cargarData($event:any){
  setTimeout(()=>{

    if(this.data.length >= 80){
      $event.target.complete();
      this.estaHabilitado = true;
      //this.infinite_scroll.disabled = true
      return;
    }

    const nuevoArr = Array(20);
    this.data.push( ...nuevoArr);
    $event.target.complete();

  }, 2000)

}

  ngOnInit() {
  }

}
