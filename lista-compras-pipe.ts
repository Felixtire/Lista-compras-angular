import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'listaCompras'
})
export class ListaComprasPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
