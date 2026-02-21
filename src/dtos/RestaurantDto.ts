export interface MenuItemDto {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
}

export interface RestaurantDto {
  id: string;
  name: string;
  address: string;
  cuisine: string;
  rating: number;
  menu: MenuItemDto[];
}

export interface RestaurantListDto {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  address: string;
}

// BFF-specific DTO: enriched for frontend display
export interface RestaurantCardDto {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  address: string;
  ratingLabel: string;
  menuItemCount: number;
}
