const express = require("express");
const app = express();

const TARGET_URL = "https://treehouse-beta.vercel.app/menu"; // YÖNLENDİRECEĞİN YER

app.get("/", (req, res) => {
  res.redirect(TARGET_URL);
});

app.listen(3000, () => {
  console.log("Redirect server is running on port 3000");
});
