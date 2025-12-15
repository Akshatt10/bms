import dotenv from "dotenv";
dotenv.config({ path: "../../packages/prisma/.env" });

import { WebSocketServer} from "ws";
import {client} from "@repo/db/client";

const server = new WebSocketServer({ port: 3001 });

server.on("connection", async (ws) => {
    const res= await client.user.create({
        data: {
            username: Math.random().toString(36).substring(7),
            password: Math.random().toString(36).substring(7)
        }
    })
  ws.send("Hello! Message From Server!!")
  console.log(res)

});