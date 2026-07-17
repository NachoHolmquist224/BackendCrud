import { Router } from "express";
import { crearUsuario, listarUsuarios, obtenerUsuarioId, borrarUsuarioPorID, editarUsuarioPorID} from "../controllers/usuarios.controllers.js";

const router = Router();
//http://localhost:3000/api/usuarios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/").post(crearUsuario).get(listarUsuarios);
router.route("/:id").get(obtenerUsuarioId).delete(borrarUsuarioPorID).put(editarUsuarioPorID).patch(editarUsuarioPorID);

export default router