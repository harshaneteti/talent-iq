import express from "express";
import { ENV } from "./lib/env.js";

const app=express();

app.get("/",(req,res)=>{
          res.status(200).json({msg:"hi"});
});

app.listen(ENV.PORT, ()=>{
    console.log(`serving  on port ${ENV.PORT}`);
}) 