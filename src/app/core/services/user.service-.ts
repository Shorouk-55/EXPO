import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { Observable, tap } from 'rxjs';
import { User } from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly httpClient = inject(HttpClient)
  storeAllData: WritableSignal<User[]> = signal<User[]>([]);

  getUsers(): Observable<User[]> {
    return this.httpClient.get<User[]>(environment.baseUrl + 'users').pipe(tap((res) => {
      this.storeAllData.set(res as any[])
      console.log(this.storeAllData());
    }))
  }
  // getSpacificUser(id: number): Observable<any> {
  //   return this.httpClient.get(`https://dummyjson.com/products/${id}`);
  // }
}
