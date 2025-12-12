import express from "express";
import {db} from "../db.js";
import {
    getAllProducts,
    getProductBySlug,
    createProduct,
    updateProduct,
    deleteProduct
}from "../controllers/productsController.js";
 
const router = express.Router();

//Obtener todos los productos
router.get("/", async (req, res)=>{
    try{
        const [rows] = await db.query(
            "SELECT id, title, slug,description, category, clothing_type,clothing_type_slug, is_active, price, original_price,image,sizes,colors FROM products WHERE is_active = 1 LIMIT 200"
        );
        const products = rows.map((product)=>({
            ...product, colors: product.colors ? product.colors.split(",").map(c=>c.trim()) : [],
            sizes: product.sizes ? product.sizes.split(",").map(s=>s.trim()) : [],
        }));
       
        res.json(products);
    }catch(err){
        console.error(err);
        res.status(500).json({error:"Error al obtener productos"});
    }
});

router.get("/search", async (req, res) => {
    const rawQ = req.query.q ?? req.query.query ?? req.query.term ?? "";
    console.log("Search request received.raqQ:", rawQ);

    try {
        const q = String(rawQ).trim();
        if(!q)
            return res.json([]);
        
        const searchTerm = `%${q.toLowerCase()}%`;

        const[rows] = await db.query(
            `SELECT id, title, slug, description, category,clothing_type,clothing_type_slug, is_active, price, original_price, image, sizes,colors FROM products WHERE is_active = 1 AND (LOWER(title) LIKE ? OR LOWER(description) LIKE ?) LIMIT 100`,[searchTerm,searchTerm]
        );

        const products = rows.map((product) => ({
            ...product, 
            colors: product.colors ? product.colors.split(",").map(c=>c.trim()) : [],
            sizes: product.sizes ? product.sizes.split(",").map(s=>s.trim()) : [],
        }));

        console.log("Search results count:",products.length);
        res.json(products);
    }catch(err){
        console.error("Error en búsqueda:", err);
        res.status(500).json({error: "Error en la búsqueda"});
    }
});

//Obtener un producto especifico por slug
router.get("/:slug", async(req, res)=>{
    const {slug} = req.params;
    try{
        const [[product]] = await db.query(
            "SELECT * FROM products WHERE slug = ?", [slug]
        );
        if (!product) 
            return res.status(404).json({error: "Producto no encontrado"});

        const [skus] = await db.query(
            "SELECT * FROM product_images WHERE product_id = ?", [product.id]
        );
        const [images] = await db.query(
            "SELECT * FROM product_images WHERE product_id = ? ORDER BY position", [product.id]
        );

        res.json({product, skus, images});
    }catch(err) {
        console.error(err);
        res.status(500).json({error:"Error al obtener el proceso"});
    }
});


router.post("/", createProduct);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);

export default router;