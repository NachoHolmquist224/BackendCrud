import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { dirname } from "path";
import { fileURLToPath } from "url";
import '../database/db.js'; //importa la conexión a la base de datos

export default class ServerConfig {
  //El objetivo del constructor es definir las propiedades del futuro objeto
  constructor() {
    this.app = express();
    this.PORT = process.env.PORT || 3000;
    this.middlewares();
  }
  //Aqui agregar los metodos del futuro objeto

  middlewares() {
    this.app.use(cors({
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"]
    })); //permite conexiones desde cualquier origen
    this.app.use(express.json()); //permite recibir datos en formato JSON
    this.app.use(morgan("dev")); //muestra en consola las peticiones realizadas al servidor
    this.app.use(cookieParser()); //permite recibir cookies en las peticiones
    const __dirname = dirname(fileURLToPath(import.meta.url));
    this.app.use(express.static(__dirname + "/../../public")); //sirve archivos estáticos desde el directorio "public"
  }

  listen() {
    this.app.listen(this.PORT, () => {
      console.info(
        `Servidor corriendo en el puerto http://localhost:${this.PORT}`,
      );
    });
  }
}
