import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

const validacionServicio = [
  body("nombreServicio")
    .notEmpty()
    .withMessage("El nombre del servicio es obligatorio")
    .isString()
    .withMessage("El nombre del servicio debe ser una cadena de texto"),
  resultadoValidacion,
];

export default validacionServicio;
