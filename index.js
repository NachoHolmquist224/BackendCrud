import router from "./src/routes/index.routes.js";
import Server from "./src/server/config.js";
//Instanciar la clase Server
const server = new Server();
//Acceder a las rutas 
server.app.use('/api',router);

server.listen();
