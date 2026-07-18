export interface Product {
  id: string;
  nombre: string;
  categoria: 'Disfraces' | 'Máscaras' | 'Maquillaje' | 'Pelucas' | 'Accesorios';
  imagen: string;
  precio: number;
  precioOferta?: number;
  descripcion: string;
  stock: number;
  nuevo: boolean;
  destacado: boolean;
  tipo: 'Nuevo' | 'Reciclado';
  tallas?: string[];
}
