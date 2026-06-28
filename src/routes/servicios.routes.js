import { Router } from "express";
import { crearServicio, prueba } from "../controllers/servicios.controllers.js";

const router = Router();
//http://localhost:3000/api/servicios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/test").get(prueba);

router.route("/crear").post(crearServicio);

export default router
