import { Router } from "express";
import orderController from "../controllers/order.controller";
import { protect } from "../middlewares/auth.middleware";

const router = Router();

/**
 * @openapi
 * /api/orders:
 *   get:
 *     tags: [Orders]
 *     summary: Get the current user's order history
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Order history fetched successfully
 *       401:
 *         description: Authentication is required
 *   post:
 *     tags: [Orders]
 *     summary: Place an order from the current user's cart
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Order placed successfully
 *       400:
 *         description: The cart is empty or contains unavailable products
 *       401:
 *         description: Authentication is required
 */
router.post("/", protect, orderController.placeOrder);
router.get("/", protect, orderController.getOrderHistory);

export default router;
