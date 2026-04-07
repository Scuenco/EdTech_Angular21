export interface OrderItem {
  id: number;
  name: string;
  description: string;
  itemId: number;
  unitPrice: number;
  quantity: number;
  total: number;
  imageUrl: string;
}