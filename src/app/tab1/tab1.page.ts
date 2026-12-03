
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ToastController } from '@ionic/angular/lazy';
import { Producto } from '../models/producto';
import { CarritoService } from '../services/carrito.service';
import { ProductosService } from '../services/productos.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {

  cargando = true;
  productos: Producto[] = [];
  error = false;

  constructor(
    private productosService: ProductosService,
    public canasto: CarritoService,
    private toastCtrl: ToastController,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    // Al iniciar la pantalla se cargan los productos.
    this.cargarProductos();
  }

  async sumarAlCanasto(producto: Producto) {

    this.canasto.meterAlCanasto(producto);

    const cartelito = await this.toastCtrl.create({
      message: producto.title + ' se agregó al carrito',
      color: 'success',
      duration: 1500
    });

    await cartelito.present();
  }

  cargarProductos() {

    this.error = false;
    this.cargando = true;

    this.productosService.getProductos().subscribe({

      next: (datos) => {
        this.productos = datos;
        this.cargando = false;

        // Actualizamos la pantalla cuando llegan los datos.
        this.cdr.markForCheck();
      },

      error: () => {
        this.cargando = false;
        this.error = true;

        this.cdr.markForCheck();
      }

    });
  }

}
