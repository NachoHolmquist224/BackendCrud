import { Router } from "express";
import { crearUsuario, listarUsuarios, registrarUsuario, confirmarCodigoVerificacion, solicitarNuevoCodigo, login, obtenerPerfil, logout} from "../controllers/usuarios.controllers.js";
import {autenticador, esAdmin} from "../middlewares/authMiddlewares.js";

const router = Router();
//http://localhost:3000/api/usuarios/
// get - obtener informacion
// post - crear informacion
// put o patch - actualizar informacion
// delete - eliminar informacion

router.route("/").post(crearUsuario).get([autenticador, esAdmin], listarUsuarios);
router.route("/registro").post(registrarUsuario);
router.route('/verificar-cuenta').post(confirmarCodigoVerificacion)
router.route('/reenviar-codigo').post(solicitarNuevoCodigo)
router.route('/login').post(login)
router.route('/logout').post(logout)
//Ruta privada
router.route('/perfil').get(autenticador, obtenerPerfil);

export default router  