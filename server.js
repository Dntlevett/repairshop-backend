const config = require("./src/config");
const app = require("./src/app");

const port = config.port;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
