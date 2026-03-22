import { Pipe, PipeTransform } from '@angular/core';
import { Voluntario } from '../models/doacao.model';

@Pipe({ name: 'filtroDisp' })
export class FiltroDispPipe implements PipeTransform {
  transform(voluntarios: Voluntario[], disp: string): number {
    return voluntarios.filter(v => v.disponibilidade === disp).length;
  }
}
