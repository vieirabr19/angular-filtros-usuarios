import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'objectEmpty',
  standalone: false
})
export class ObjectEmptyPipe implements PipeTransform {
  transform(obs: any): boolean {
    const isObs = Object.keys(obs || {}).length > 0;
    return isObs ? true : false;
  }
}