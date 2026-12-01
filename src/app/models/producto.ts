// Forma de un producto tal como lo devuelve DummyJSON (solo los campos que usamos).
export interface Producto {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
}

// La API no devuelve un arreglo directo, sino un objeto con la lista adentro.
export interface RespuestaProductos {
  products: Producto[];
  total: number;
}
