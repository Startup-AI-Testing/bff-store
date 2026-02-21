import { RestaurantListDto, RestaurantDto } from "../dtos/RestaurantDto";
import { MenuItemDto } from "../dtos/RestaurantDto";
import { OrderResponseDto } from "../dtos/OrderDto";

const API_ORDERS_URL = process.env.API_ORDERS_URL || "http://localhost:3001";

async function fetchJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_ORDERS_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new ApiError(response.status, (error as { error: string }).error || "Unknown error");
  }

  return response.json() as Promise<T>;
}

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

export class ApiOrdersClient {
  static async getRestaurants(): Promise<RestaurantListDto[]> {
    return fetchJson<RestaurantListDto[]>("/api/restaurants");
  }

  static async getRestaurant(id: string): Promise<RestaurantDto> {
    return fetchJson<RestaurantDto>(`/api/restaurants/${id}`);
  }

  static async getMenu(restaurantId: string): Promise<MenuItemDto[]> {
    return fetchJson<MenuItemDto[]>(`/api/restaurants/${restaurantId}/menu`);
  }

  static async getOrders(customerId: string): Promise<OrderResponseDto[]> {
    return fetchJson<OrderResponseDto[]>(`/api/orders?customerId=${customerId}`);
  }

  static async getOrder(id: string): Promise<OrderResponseDto> {
    return fetchJson<OrderResponseDto>(`/api/orders/${id}`);
  }

  static async createOrder(data: {
    customerId: string;
    restaurantId: string;
    items: { menuItemId: string; quantity: number }[];
    deliveryAddress: string;
  }): Promise<OrderResponseDto> {
    return fetchJson<OrderResponseDto>("/api/orders", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  static async updateOrderStatus(id: string, status: string): Promise<OrderResponseDto> {
    return fetchJson<OrderResponseDto>(`/api/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  }
}
