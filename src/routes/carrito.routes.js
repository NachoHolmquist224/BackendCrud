import { Router } from "express";
import { agregarAlCarrito } from "../controllers/carrito.controllers.js";
import { autenticador } from "../middlewares/authMiddlewares.js";

const router = Router();

router.route("/").post(autenticador, agregarAlCarrito)

export default router