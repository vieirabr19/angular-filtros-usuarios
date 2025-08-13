import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'phone',
  standalone: false
})
export class PhonePipe implements PipeTransform {
  transform(phone: string): string {
    if(!phone) return 'Telefone inválido ou não existe.';

    const phoneClone = phone && phone.replace(/\D/g, '');
    const isPhoneCell = phoneClone.length === 11;

    return isPhoneCell 
      ? this.formatPhone(phoneClone, 2, 7) 
      : this.formatPhone(phoneClone, 2, 6);
  }

  formatPhone(phone: string, n1: number, n2: number){
    return `(${phone.substring(0, 2)}) ${phone.substring(n1, n2)}-${phone.substring(n2)}`;
  }
}