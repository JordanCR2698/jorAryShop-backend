import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productRoutes from "./routes/products.js";
import userRoutes from "./routes/users.js";
import orderRoutes from "./routes/order.js";
import {db} from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
    // cors({
    // origin: "http://localhost:3000",
    // methods: ["GET", "POST", "PUT", "DELETE"],
    // credentials: true, 
    // }) 
// );
app.use(express.json());

// app.post("/api/order", async(req,res) => {
//     const {variant_id, quantity} = req.body;

//     try{
//         await db.query(
//             "UPDATE product_variants SET quantity = quantity - ? WHERE id = ? AND quantity >= ?",
//             [quantity,variant_id,quantity]
//         );
//         res.json({message: "Compra realizada"});
//     }catch(error){
//         console.error(error);
//         res.status(500).json({error: "Error procesando compra"});
//     }
// });

app.use("/images", express.static("public/images"));

//comprobacion de conexion
db.getConnection().then(()=>console.log("Conectado correctamente a MySQL")).catch((err)=>console.error("Error de conexion MySQL:", err));

//Usar las rutas
app.use("/api/products",productRoutes);
app.use("/api/users",userRoutes);
app.use("/api/orders",orderRoutes);

//Puerto del servidor
const PORT = 4000;
app.listen(PORT, ()=>console.log(`Servidor corriendo en puerto ${PORT}`));
