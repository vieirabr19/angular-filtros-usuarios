import { AfterViewInit, Component, ContentChild, ElementRef, OnInit, QueryList, TemplateRef, ViewChildren } from '@angular/core';

import { UsersList } from './data/users-list';

import { IUser } from './interfaces/user/user.interface';
import { FilterOptions } from './interfaces/filter-options.interface';

import { filteredUsersList } from './utils/filtered-users-list';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, AfterViewInit {
  usersList: IUser[] = [];
  usersListFiltered: IUser[] = [];
  userSelected: IUser = {} as IUser;
  
  @ViewChildren('meuButton') meuButtonEl!: QueryList<ElementRef<HTMLButtonElement>>;
  
  listButton: string[] = ['Botão 1', 'Botão 2', 'Botão 3'];
  
  ngOnInit() {
    setTimeout(() => {
      this.usersList = UsersList;
      this.usersListFiltered = UsersList;
    }, 100);
  }
  
  ngAfterViewInit() {
    this.meuButtonEl.changes.subscribe(res => console.log(res));
  }

  changeColor(event: Event){
    const btnEl = event.target as HTMLButtonElement;
    
    btnEl.style.backgroundColor = 'orange';
    btnEl.style.color = 'white';
  }

  resetButton(){
    this.meuButtonEl.forEach(btnEl => btnEl.nativeElement.removeAttribute('style'));
  }

  removeButton(){
    this.listButton.shift();
  }

  // filtros
  onUserSelected(user: IUser) {
    this.userSelected = user;
  }

  onFilter(filterOptions: FilterOptions) {
    this.usersListFiltered = filteredUsersList(filterOptions, this.usersList);
  }

}
