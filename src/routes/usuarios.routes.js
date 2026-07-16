import { Router } from "express";
import { crearUsuario, listarUsuarios, obtenerUsuarioId, borrarUsuarioPorID, editarUsuarioPorID, prueba } from "../controllers/usuarios.controllers.js";
import { validacionUsuario, validacionIDUsuario, validacionUsuarioPatch } from "../middlewares/validacionUsuario.js";

const router = Router();
//http://localhost:3000/api/usuarios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/").post(validacionUsuario, crearUsuario).get(listarUsuarios);
router.route("/:id").get(validacionIDUsuario, obtenerUsuarioId).delete(validacionIDUsuario, borrarUsuarioPorID).put([validacionIDUsuario, validacionUsuario], editarUsuarioPorID).patch(validacionUsuarioPatch, editarUsuarioPorID);

export default router