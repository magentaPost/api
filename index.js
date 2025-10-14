import http from "http";

const server = http.createServer((req, res) => {
  try {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hola mundo");
  } catch (error) {
    console.error("Ha ocurrido un error:");
  }
});

server.listen(3000, () => {
  console.log("Servidor escuchando en el puerto 3000");
});
