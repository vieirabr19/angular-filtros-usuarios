import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, Subscription } from 'rxjs';

import { UsersService } from '../../services/users.service';
import { IUserResponse } from '../../interfaces/user/user-response.interface';

@Component({
  selector: 'app-obs-com-objeto',
  standalone: false,
  templateUrl: './obs-com-objeto.component.html',
  styleUrl: './obs-com-objeto.component.scss'
})
export class ObsComObjetoComponent implements OnInit, OnDestroy {
  user: IUserResponse = {} as IUserResponse;
  userSubs: Subscription | undefined;

  user$!: Observable<IUserResponse>;

  constructor(
    private readonly _userService: UsersService,
    @Inject(PLATFORM_ID) private platformId: object
  ){}
  
  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) { // garante que roda no cliente      
      this.userSubs = this._userService.getUserById(1).subscribe(user => this.user = user);

      this.user$ = this._userService.getUserById(2);
    }
  }

  ngOnDestroy() {
    this.userSubs  && this.userSubs.unsubscribe();
  }
}
