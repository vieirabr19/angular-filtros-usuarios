import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'statusImage',
  standalone: false
})
export class StatusImagePipe implements PipeTransform {
  transform(status: number): string {
    if(status === undefined) return '';

    const statusImage: {[key: number]: string} = {
      1: 'how_to_reg',
      2: 'person_off'
    };

    return statusImage[status];
  }
}