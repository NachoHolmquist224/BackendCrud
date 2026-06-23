import express from "express";
import cors from "cors";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { getDefaultAutoSelectFamilyAttemptTimeout } from "net";

export default class ServerConfig {
  //El objetivo del constructor es definir las propiedades del futuro objeto
  constructor() {
    this.app = express();
    this.PORT = process.env.PORT || 3000;
  }
  //Aqui agregar los metodos del futuro objeto

  listen() {
    this.app.listen(this.PORT, () => {
      console.info(`Servidor corriendo en el puerto http://localhost:${this.PORT}`);
    });
  }
}
