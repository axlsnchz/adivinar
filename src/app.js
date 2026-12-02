import express from "express"; 
import cors from "cors"; 

import AdivinarRouter from "./service/adivinarService.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/adivinar", AdivinarRouter)

export default app;