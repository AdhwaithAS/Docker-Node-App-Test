import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Dokcer TEST</title>
    </head>
    <body>
        <h1>HELLO WORLD</h1>
    <hr/>
    <p>This is a Docker Test App</p>
    </body>
    </html>
    `);
});
app.listen(3001, () => {
  console.log("Running on PORT 3001!");
});
