import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { firstValueFrom, lastValueFrom, Observable } from 'rxjs';

import { UsersService } from '../../services/users.service';
import { UsersListResponse } from '../../types/users-list-response.type';
import { IUserResponse } from '../../interfaces/user/user-response.interface';

@Component({
  selector: 'app-obs-com-array',
  standalone: false,
  templateUrl: './obs-com-array.component.html',
  styleUrl: './obs-com-array.component.scss'
})
export class ObsComArrayComponent implements OnInit {
  users$!: Observable<UsersListResponse>;
  usersPromise!: Promise<IUserResponse>;
  userPromiseForId: Promise<IUserResponse> | undefined;

  constructor(
    private readonly _userService: UsersService,
    @Inject(PLATFORM_ID) private platformId: object
  ){}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) { // garante que roda no cliente      
      this.users$ = this._userService.getUsers();
      this.usersPromise = this._userService.getUsersPromise();
      this.userPromiseForId = lastValueFrom(this._userService.getUserById(2));
    }
  }
}
