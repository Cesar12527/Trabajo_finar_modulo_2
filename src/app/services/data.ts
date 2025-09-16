import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


export class Data {
 private API_URL : string = 'https://jsonplaceholder.typicode.com/users';

 constructor(private http: HttpClient){}

 getUsuarios(){
    return this.http.get(this.API_URL)
 }


}
