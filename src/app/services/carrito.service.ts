import { Injectable } from "@angular/core";
import { Producto } from "../models/producto";

@Injectable({
  providedIn: 'root'
})
export class CarritoService{

  miBolsita:Producto[] = [];
  cambioDelDia = 6319;
  
  meterAlCanasto(producto: Producto) {
    this.miBolsita.push(producto);
  }

  sacarDelCanasto(posicion: number){
    this.miBolsita.splice(posicion, 1);
  
  }

  vaciarCanasto(){
    this.miBolsita = [];
  
      }

    pasarAGuaranies(precios: number): number{
      return Math.round(precios * this.cambioDelDia);
    }

    totalAPagar(): number {
      let cuenta = 0
      for (const producto of this.miBolsita){
        cuenta = cuenta + this.pasarAGuaranies(producto.price);
      }
      return cuenta;
      
    } 
  }