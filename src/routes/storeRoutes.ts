import { Router, Request, Response } from "express";
import { ApiOrdersClient, ApiError } from "../clients/ApiOrdersClient";
import { BffMapper } from "../mappers/BffMapper";
import { CreateOrderRequestDto } from "../dtos/OrderDto";

const router = Router();

// Hardcoded customer for demo purposes
const DEMO_CUSTOMER_ID = "customer-001";

// GET /bff/restaurants - List restaurants as cards
router.get("/restaurants", async (_req: Request, res: Response) => {
  try {
    const restaurants = await ApiOrdersClient.getRestaurants();

    // Fetch full details to get menu count
    const detailed = await Promise.all(
      restaurants.map((r) => ApiOrdersClient.getRestaurant(r.id))
    );

    const cards = detailed.map(BffMapper.toRestaurantCard);
    res.json(cards);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /bff/restaurants/:id - Get restaurant detail with menu
router.get("/restaurants/:id", async (req: Request, res: Response) => {
  try {
    const restaurant = await ApiOrdersClient.getRestaurant(req.params.id);
    res.json(restaurant);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /bff/restaurants/:id/menu - Get available menu items
router.get("/restaurants/:id/menu", async (req: Request, res: Response) => {
  try {
    const menu = await ApiOrdersClient.getMenu(req.params.id);
    res.json(menu);
  } catch (err) {
    handleError(res, err);
  }
});

// POST /bff/orders - Create order for demo customer
router.post("/orders", async (req: Request, res: Response) => {
  try {
    const dto: CreateOrderRequestDto = req.body;
    const order = await ApiOrdersClient.createOrder({
      customerId: DEMO_CUSTOMER_ID,
      restaurantId: dto.restaurantId,
      items: dto.items,
      deliveryAddress: dto.deliveryAddress,
    });
    res.status(201).json(order);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /bff/orders - List orders for demo customer
router.get("/orders", async (_req: Request, res: Response) => {
  try {
    const orders = await ApiOrdersClient.getOrders(DEMO_CUSTOMER_ID);
    const summaries = orders.map(BffMapper.toOrderSummary);
    res.json(summaries);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /bff/orders/:id - Get order detail
router.get("/orders/:id", async (req: Request, res: Response) => {
  try {
    const order = await ApiOrdersClient.getOrder(req.params.id);
    res.json(order);
  } catch (err) {
    handleError(res, err);
  }
});

function handleError(res: Response, err: unknown) {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ error: err.message });
  } else {
    console.error("BFF error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
}

export default router;
