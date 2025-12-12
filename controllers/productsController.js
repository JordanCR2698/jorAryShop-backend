import {db} from "../db.js";
import router from "../routes/products.js";
import { slugify } from "../utils/slugify.js";

//Obtener todos los productos
export const getAllProducts = async (req,res) => {
    try{
        const[rows] = await db.query(
            "SELECT id, title, slug,description, category,clothing_type_slug,is_active, price, original_price, image,sizes,colors FROM products WHERE is_active = 1 LIMIT 100"
        );
        const products = rows.map((product)=>({
            ...product, colors: product.colors ? product.colors.split(",").map(c=>c.trim()) : [],
            sizes: product.sizes ? product.sizes.split(",").map(s=>s.trim()) : [],
        }));
        
        res.json(products);
    }catch(error){
        console.error(error);
        res.status(500).json({error:"Error al obtener los prdouctos"});
    }
};
//Obtener todos los productos por slug
export const getProductBySlug = async(req, res) => {
    const {slug} = req.params;
    try{
        const[[product]] = await db.query(
            "SELECT * FROM products WHERE slug = ?", [slug]
        );
        if (!product) return
            res.status(404).json({error: "Producto no encontrado"});
        const [skus] = await db.query(
            "SELECT * FROM product_skus WHERE product_id = ?",[product.id]
        );
        const [image] = await db.query(
            "SELECT * FROM product_images WHERE product_id = ? ORDER BY position", [product_id]
        );
        res.json({product, skus, image});
    }catch (error){
        console.error(error);
        res.status(500).json({error: "Error al obtener el producto"});
    }
};
//Crear producto
export const createProduct = async(req, res)=>{
    try{
        const{title, slug, description, price, category,clothing_type, image, original_price,sizes,colors} = req.body;
        const clothing_type_slug = slugify(clothing_type);

        if(!title||!price||!image){
            return res.status(400).json({error:"Faltan campos obligatorios"});
        }
        const sql = `INSERT INTO products (title, slug, description, price, category,clothing_type,clothing_type_slug, image, original_price,sizes,colors, is_active) VALUES (?, ?, ?, ?, ?, ?,?,?,?, ?, ?, 1)`;

        const [result] = await db.query(
            sql, [title, slug || title.toLowerCase().replace(/\s+/g,"_"), description, price, category || "General",clothing_type,clothing_type_slug,image, original_price,sizes,colors]
        ); 
        res.status(201).json({message: "Producto creado correctamente", id: result.insertId});
    }catch (error){
        console.error(error);
        res.status(500).json({error: "Error al crear el prducto"});
    }
};
//Actualizar producto
export const updateProduct = async(req, res)=>{
    const{id} = req.params;
    const{title, price, description,image,original_price,category,clothing_type,is_active,sizes,colors} = req.body;
    try{
        const sql =
            `UPDATE products SET title = ?, price=?, description=?, image=?, original_price=?, category=?,clothing_type=?, is_active=?, sizes=?, colors=? WHERE id=?`;
        await db.query(
            sql,
            [title, price, description, image, original_price, category,clothing_type,sizes,colors, is_active, id]
        );
        res.json({message: "Producto actualizado correctamente"});
    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error al actualizar el producto"});
    }
};
//Eliminar producto
export const deleteProduct = async(req, res)=>{
    const{id} = req.params;
    try{
        const[result]=await db.query(
            "DELETE FROM products WHERE id=?",[id]
        );
        if(result.affectedRows===0){
            return res.status(404).json({error: "Producto no encontrado"});
        }
        res.json({success:true, message: "Producto eliminado correctamente"});
    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error al eliminar el producto"});
    }
};



