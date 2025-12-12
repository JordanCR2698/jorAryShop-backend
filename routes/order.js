import express from "express";
import{
    createOrder,
    getOrders,
    getOrdersByUser,
    updateOrderStatus,
    getOrderById,
    deleteOrder
} from "../controllers/ordersControllers.js";
import router from "./products.js";

const route = express.Router();

router.post("/", createOrder);
router.get("/", getOrders);
router.get("/:id", getOrderById);
router.get('/user/:user_id', getOrdersByUser);
router.put('/id/status', updateOrderStatus);
router.delete("/:id", deleteOrder);

export default router;