export interface CreateOrderItemDto {
  menuItemId: string;
  quantity: number;
}

export interface CreateOrderRequestDto {
  restaurantId: string;
  items: CreateOrderItemDto[];
  deliveryAddress: string;
}

export interface OrderItemResponseDto {
  menuItemId: string;
  menuItemName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface OrderResponseDto {
  id: string;
  customerId: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItemResponseDto[];
  status: string;
  totalAmount: number;
  deliveryAddress: string;
  createdAt: string;
  updatedAt: string;
}

// BFF-specific DTO: formatted for frontend
export interface OrderSummaryDto {
  id: string;
  restaurantName: string;
  status: string;
  statusLabel: string;
  totalAmount: string;
  itemCount: number;
  createdAt: string;
}
