import "dotenv/config";
import app from "./app"

const PORT = process.env.PORT;

app.listen(PORT, () =>{

    console.log("El servidor inicio el puerto: "+env)
})