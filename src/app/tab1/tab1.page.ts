import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductosService } from '../services/productos.service';
import { Producto } from '../models/producto';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {

  productos: Producto[] = [];
  cargando = true;   // muestra el ion-spinner mientras es true
  error = false;     // muestra el mensaje de error si la API falla

  // ChangeDetectorRef: esta versión de Angular no usa Zone.js, así que después de recibir
  // datos asíncronos hay que avisarle que vuelva a dibujar la pantalla (markForCheck).
  constructor(
    private productosService: ProductosService,
    private cdr: ChangeDetectorRef
  ) {}

  // ngOnInit se ejecuta una vez cuando se crea la página: ahí cargamos los datos.
  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.cargando = true;
    this.error = false;

    this.productosService.getProductos().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.error = true;
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }
}
