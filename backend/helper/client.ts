import dotenv from "dotenv";
dotenv.config({
   path : "./.env"
})
import { OpenRouter } from "@openrouter/sdk";
export const client = new OpenRouter({apiKey : process.env.API_KEY});