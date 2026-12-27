const express = require("express");
const path = require("node:path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";
const rootDir = __dirname;

app.use(express.static(path.join(rootDir, "public")));
app.use(express.static(rootDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`Galaxy Gym static server running at http://${HOST}:${PORT}`);
  });
}

module.exports = app;
