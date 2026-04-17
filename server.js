const express = require("express");
const talentRoutes = require("./routes/talent.routes");
const jobRoutes = require("./routes/job.routes");

const PORT = 5000;
const api = express();

api.use(express.json());
api.use(express.static("public"));

api.use("/talent", talentRoutes);
api.use("/job", jobRoutes);

api.listen(PORT, ()=>{
    console.log("Server running in http://localhost:5000");
});