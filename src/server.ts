/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server: Server;



const startServer=async()=>{
  try{
    await mongoose.connect(envVars.DB_URL)
    console.log("Connected to DB")

    server=app.listen(envVars.PORT, ()=>{
      console.log(`🚀 The Server is running on the Port:::: ${envVars.PORT}`)
    })

  }catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}
startServer();
// unhandled Rejection Error
process.on("unhandledRejection",(err)=>{
  console.log("❌ Unhandled Rejection detected.... Server shutting down",err)
  if(server){
    server.close(()=>{
    process.exit(1)
    });
    process.exit(1)
  }
})
// Promise.reject(new Error("I forgot to catch this promise"))

// Uncaught Exception Detected
process.on("uncaughtException",(err)=>{
  console.log("❌ Uncaught Exception Error detected... Server Shutting Down", err)
  if(server){
    server.close(()=>{
      process.exit(1)
    })
  }
  process.exit(1)
})

// throw new Error("I forgot to handle this local ERROR")


// SIGTERM ERROR, Signal Termination Error
process.on("SIGTERM",()=>{
  console.log(("❌ SIGTERM signal received... server shutting down.."))
  if(server){
    server.close(()=>{
      process.exit(1)
    })
  }
  process.exit(1)
})
// Promise.reject(new Error("I forgot to catch this promise"))


// my personal command to shut down the server

process.on("SIGINT",()=>{
  console.log("❌SIGINT signal received... server shutting down...")
  if(server){
    server.close(()=>{
      process.exit(1)
    })
  }
  process.exit(1)
})

