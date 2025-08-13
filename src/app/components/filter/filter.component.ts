import { Component, EventEmitter, Output } from '@angular/core';

import { FilterOptions } from '../../interfaces/filter-options.interface';

@Component({
  selector: 'app-filter',
  standalone: false,
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss'
})
export class FilterComponent {
  filterOptions: FilterOptions = {
    name: undefined,
    startDate: null,
    endDate: null,
    status: undefined
  };

  listStatus = [
    { description: 'Ativo', value: 1 },
    { description: 'Inátivo', value: 2 },
  ];

  @Output('filteredUsers') filteredUsersEmitt = new EventEmitter<FilterOptions>();

  onFilter(){
    this.filteredUsersEmitt.emit(this.filterOptions);
  }

  hasFieldWithValue(): boolean {
    const { name, startDate, endDate, status } = this.filterOptions;
    const isValid = name || startDate || endDate || status !== undefined;
    
    return isValid ? true : false;
  }
}
