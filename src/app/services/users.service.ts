import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { IUserResponse } from '../interfaces/user/user-response.interface';
import { UsersListResponse } from '../types/users-list-response.type';

const responsePromiseObj = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: {
      lat: "-37.3159",
      lng: "81.1496"
    }
  },
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
    bs: "harness real-time e-markets"
  }
}

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  constructor(
    private readonly _http: HttpClient
  ) { }

  getUsersPromise(): Promise<IUserResponse> {
    return new Promise<IUserResponse>((resolve, reject) => {
      setTimeout(() => resolve(responsePromiseObj), 3000);
    });
  }

  getUsers(): Observable<UsersListResponse> {
    return this._http.get<UsersListResponse>('https://jsonplaceholder.typicode.com/users');
  }

  getUserById(userId: number): Observable<IUserResponse> {
    return this._http.get<IUserResponse>(`https://jsonplaceholder.typicode.com/users/${userId}`);
  }
}
