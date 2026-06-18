import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./Config/DB.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, ".env") }); 
connectDB(); 
app.listen(process.env.PORT, () => { 
console.log( 
`Server Running On Port ${process.env.PORT}` 
); 
}); 