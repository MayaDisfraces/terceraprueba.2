import { Product } from './Product';

export interface CartItem {
  product: Product;
  cantidad: number;
  tallaSeleccionada?: string;
}
