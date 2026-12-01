import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { Producto, RespuestaProductos } from '../models/producto';

// providedIn: 'root' -> Angular crea una sola instancia del servicio para toda la app.
@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  // La URL sale del archivo environment, no está escrita a mano acá.
  private url = `${environment.apiUrl}/products`;

  // HttpClient se inyecta por constructor.
  constructor(private http: HttpClient) {}

  // Pide 30 productos y devuelve solo el arreglo "products".
  getProductos(): Observable<Producto[]> {
    return this.http
      .get<RespuestaProductos>(`${this.url}?limit=30`)
      .pipe(map(respuesta => respuesta.products));
  }
}
