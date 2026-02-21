import { RestaurantDto, RestaurantCardDto } from "../dtos/RestaurantDto";
import { OrderResponseDto, OrderSummaryDto } from "../dtos/OrderDto";

function getRatingLabel(rating: number): string {
  if (rating >= 4.5) return "Excellent";
  if (rating >= 4.0) return "Very Good";
  if (rating >= 3.5) return "Good";
  return "Average";
}

const statusLabels: Record<string, string> = {
  pending: "Order Placed",
  confirmed: "Confirmed",
  preparing: "Being Prepared",
  delivering: "On the Way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export class BffMapper {
  static toRestaurantCard(restaurant: RestaurantDto): RestaurantCardDto {
    return {
      id: restaurant.id,
      name: restaurant.name,
      cuisine: restaurant.cuisine,
      rating: restaurant.rating,
      address: restaurant.address,
      ratingLabel: getRatingLabel(restaurant.rating),
      menuItemCount: restaurant.menu.filter((i) => i.available).length,
    };
  }

  static toOrderSummary(order: OrderResponseDto): OrderSummaryDto {
    return {
      id: order.id,
      restaurantName: order.restaurantName,
      status: order.status,
      statusLabel: statusLabels[order.status] || order.status,
      totalAmount: `$${order.totalAmount.toFixed(2)}`,
      itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
      createdAt: order.createdAt,
    };
  }
}
