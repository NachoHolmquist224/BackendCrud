import { Router } from "express";
import { crearUsuario, listarUsuarios, obtenerUsuarioId, borrarUsuarioPorID, editarUsuarioPorID, registrarUsuario, confirmarCodigoVerificacion, solicitarNuevoCodigo, login, obtenerPerfil} from "../controllers/usuarios.controllers.js";
import {autenticador} from "../middlewares/authMiddlewares.js";

const router = Router();
//http://localhost:3000/api/usuarios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/").post(crearUsuario).get(listarUsuarios);
router.route("/registro").post(registrarUsuario);
router.route("/:id").get(obtenerUsuarioId).delete(borrarUsuarioPorID).put(editarUsuarioPorID).patch(editarUsuarioPorID);
router.route('/verificar-cuenta').post(confirmarCodigoVerificacion)
router.route('/reenviar-codigo').post(solicitarNuevoCodigo)
router.route('/login').post(login)
router.route('/perfil').get(autenticador, obtenerPerfil);

export default router  