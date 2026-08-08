import { Router } from "express";
import serviciosRouter from "./servicios.routes.js";
import usuariosRouter from "./usuarios.routes.js"
import categoriasRouter from "./categorias.routes.js"

const router = Router();

router.use('/servicios', serviciosRouter);
router.use('/usuarios', usuariosRouter);
router.use('/categorias', categoriasRouter);


export default router;