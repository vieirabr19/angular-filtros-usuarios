import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'valueEmpty',
  standalone: false
})
export class ValueEmptyPipe implements PipeTransform {
  transform(value: any): string | any {
    const isEmpty = value === undefined || value === null || value === '';

    if(isEmpty) return '-';

    return value;
  }
}