import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'status',
  standalone: false
})
export class StatusPipe implements PipeTransform {
  transform(status: number): string {
    try {
      if (status === 3) throw new Error('Ocorreu um erro.');

      const statusImage: { [key: number]: string } = {
        1: 'Ativo',
        2: 'Inátivo'
      }

      return statusImage[status];

    } 
    catch (error) {
      console.error(error);
      return 'Status inválido.';
    }
  }
}