import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { ItemLista } from './ItemLista';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-compras',
  imports: [FormsModule, CommonModule],
  templateUrl: './lista-compras.html',
  styleUrls: ['./lista-compras.scss']

})
export class ListaCompras {
  item : string ='';
  lista: ItemLista[]=[];


  adicionarItem(){

     if (this.item.trim().length === 0) {
      return;
    }
     let itemLista = new ItemLista();

    itemLista.nome = this.item;
    itemLista.id = this.lista.length + 1;
    this.lista.push(itemLista);
    this.item='';

    }
    riscarItem(ItemLista:ItemLista){
      ItemLista.comprado = !ItemLista.comprado;
    }


}
