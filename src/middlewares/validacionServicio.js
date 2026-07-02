import { body, param } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

export const validacionServicio = [
  body("nombreServicio")
    .notEmpty()
    .withMessage("El nombre del servicio es obligatorio")
    .isString()
    .withMessage("El nombre del servicio debe ser una cadena de texto")
    .isLength({ min: 5, max: 100 })
    .withMessage("El nombre del servicio debe tener entre 5 y 100 caracteres"),
  body("precio")
    .notEmpty()
    .withMessage("El precio del servicio es obligatorio")
    .isNumeric()
    .withMessage("El precio del servicio debe ser un número")
    .isFloat({ min: 50 })
    .withMessage("El precio del servicio debe ser mayor a $50"),
  body("categoria")
    .notEmpty()
    .withMessage("La categoría del servicio es obligatoria")
    .isString()
    .withMessage("La categoría del servicio debe ser una cadena de texto")
    .isIn(["Desarrollo Web", "Backend & API", "Consultoría"])
    .withMessage(
      "La categoría del servicio debe ser una de las siguientes: Desarrollo Web, Backend & API, Consultoría",
    ),
  body("imagen")
    .notEmpty()
    .withMessage("La imagen del servicio es obligatoria")
    .isString()
    .withMessage("La imagen del servicio debe ser una cadena de texto")
    .matches(/^https:\/\/.+\.(jpg|jpeg|png|webp|avif|svg)$/)
    .withMessage(
      "La imagen del servicio debe ser una URL válida que termine en .jpg, .jpeg, .png, .webp, .avif o .svg",
    ),
  body("descripcion")
    .notEmpty()
    .withMessage("La descripción del servicio es obligatoria")
    .isString()
    .withMessage("La descripción del servicio debe ser una cadena de texto")
    .isLength({ min: 10, max: 500 })
    .withMessage(
      "La descripción del servicio debe tener entre 10 y 500 caracteres",
    ),
  resultadoValidacion,
];

export const validacionIDservicio = [
  param("id")
    .isMongoId()
    .withMessage("El ID del servicio debe ser un ID de MongoDB válido"),
  resultadoValidacion,
];
