import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';

import { FilterOptions } from "../interfaces/filter-options.interface";
import { IUser } from "../interfaces/user/user.interface";

export const filteredUsersList = (filterOptions: FilterOptions, usersList: IUser[]): IUser[] => {
    let usersFiltered: IUser[] = [];

    usersFiltered = filteredUsersListByName(filterOptions.name, usersList);
    usersFiltered = filteredUsersListByDate(filterOptions.startDate, filterOptions.endDate, usersFiltered);
    usersFiltered = filteredUsersListByStatus(filterOptions.status, usersFiltered);

    return usersFiltered;
  }

  const filteredUsersListByName = (name: string | undefined, usersList: IUser[]): IUser[] => {
    if (!name) return usersList;
    return usersList.filter(user => user.nome.toLowerCase().includes(name.toLowerCase()));
  }

  const filteredUsersListByDate = (startDate: Date | null, endDate: Date | null, usersList: IUser[]): IUser[] => {
    const isDates = startDate === null || endDate === null;
    if (isDates) return usersList;

    const dateInterval = (user: IUser) => isWithinInterval(new Date(user.dataCadastro), {
      start: startOfDay(startDate),
      end: endOfDay(endDate)
    });

    return usersList.filter(dateInterval);
  }

  const filteredUsersListByStatus = (status: number | undefined, usersList: IUser[]): IUser[] => {
    if (status === undefined) return usersList;
    return usersList.filter(user => user.ativo === status);
  }