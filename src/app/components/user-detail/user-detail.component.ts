import { Component, Input } from '@angular/core';

import { IUser } from '../../interfaces/user/user.interface';

@Component({
  selector: 'app-user-detail',
  standalone: false,
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.scss'
})
export class UserDetailComponent {
  @Input() user: IUser = {} as IUser;
}
