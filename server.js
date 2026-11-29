import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get("/api/:date", (req, res) => {
  const date_string = req.params.date;
  let jsonData = {};
  
  let sentDate;
  if(isNaN(date_string)){
    sentDate = new Date(date_string);
  }
  else{
    sentDate = new Date(Number(date_string));
  }
  
  if(isNaN(sentDate.getTime())){
    jsonData = {error: "Invalid Date"};
  }
  else{
    jsonData = {
      unix: sentDate.getTime(),
      utc: sentDate.toUTCString()
    };
  }

  res.json(jsonData);
});


app.get("/api/", (req, res) => {
  const date_string = req.params.date;
  let jsonData = {};
  const nowDate = new Date();
  jsonData = {
    unix: nowDate.getTime(),
    utc: nowDate.toUTCString()
  };
  res.json(jsonData);
});
// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});
