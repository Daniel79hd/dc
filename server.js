const express = require("express");
const axios = require("axios");
const m3uParser = require("m3u-parser");

const app = express();

app.get("/channels", async (req, res) => {
  try {
    const url = "http://tv.m3uts.xyz/get.php?username=m&password=m&type=m3u";
    const response = await axios.get(url);

    const parser = new m3uParser.M3UParser();
    parser.read(response.data);
    const channels = parser.getResult();

    res.json(channels);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener canales" });
  }
});

app.listen(3001, () => console.log("Backend corriendo en puerto 3001"));
