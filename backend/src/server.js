const app = require("./app");
const { port } = require("./config");

app.listen(port, () => {
  console.log(`Servidor backend escuchando en http://localhost:${port}`);
});
