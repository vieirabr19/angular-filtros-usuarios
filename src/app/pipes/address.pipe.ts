import { Pipe, PipeTransform } from "@angular/core";

import { IAddress } from "../interfaces/user/address.interface";

@Pipe({
  name: 'address',
  standalone: false
})
export class AddressPipe implements PipeTransform {
  transform(address: IAddress): string {
    if(!address) return 'Endereço indisponível!';

    const { rua, numero, cidade, estado } = address;
    const isValidAddress = !rua || numero === null || numero === undefined || !cidade || !estado;

    if(isValidAddress) return 'Endereço inválido!';
    return `${rua}, ${numero}, ${cidade}-${estado}`;
  }
}