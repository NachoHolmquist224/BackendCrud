import { Router } from "express";
import { crearServicio, listarServicios, obtenerServicioId, borrarServicioPorID, editarServicioPorID, prueba } from "../controllers/servicios.controllers.js";
import {validacionServicio, validacionIDservicio, validacionServicioPatch} from "../middlewares/validacionServicio.js";

const router = Router();
//http://localhost:3000/api/servicios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/test").get(prueba);
router.route("/").post(validacionServicio, crearServicio).get(listarServicios);
router.route("/:id").get(validacionIDservicio, obtenerServicioId).delete(validacionIDservicio, borrarServicioPorID).put([validacionIDservicio, validacionServicio], editarServicioPorID).patch(validacionServicioPatch, editarServicioPorID);

export default router
 