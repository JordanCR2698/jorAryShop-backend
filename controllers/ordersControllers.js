import {db} from "../db.js";
import Order from "../models/orderModel.js";

//Crear ordenes
export const createOrder = async(req, res)=> {
    const { user_id, product_name, quantity, price } = req.body;
    const total = quantity + price;
    const newOrder = {user_id, product_name, quantity, price, total};
    
    Order.create(newOrder, (err,result)=>{
        if(err) return
            res.status(500).json({message: 'Error al crear el pedido', error: err});
            res.status(201).json({message: 'Pedido creado', orderId: result.insertId});
    });
};

//Obtener todos los pedidos
export const getOrders = async (req, res) => {
    Order.getAll((err, rows)=>{
        if(err) return
            res.status(500).json({message: 'Error al obtener los pedidos', error: err});
            res.json(rows);
    });
};

//Obtener un pedido por ID
export const getOrderById = async (req, res) => {
    const {id} = req.params;
    Order.getById =(id, (err, rows)=>{
        if(err) return
            res.status(500).json({message: 'Error al obtener el pedido', error: err});
        if(rows.length==0) return
            res.status(404).json({message: 'Pedido no encontrado'});
        res.json(rows[0]);
    });
};

export const getOrdersByUser = (req, res)=>{
    const {user_id} = req.params;
    Order.getByUser(user_id, (err, rows)=>{
        if (err) return 
            res.status(500).json({message: 'Error al obtener pedidos del usuario', error: err});
            res.json(rows);
    });
};

export const updateOrderStatus = (req, res)=>{
    const {id}=req.params;
    const {status} = req.body;

    Order.updateStatus(id,status, (err,result)=>{
        if (err) return 
            res.status(500).json({message: 'Error al actualizar el pedido', error: err});
        res.json({message: 'Pedido eliminado correctamente'});
    });
};

//Eliminar pedido
export const deleteOrder = async (req, res) => {
    const{id} = req.params;
    try{
        await db.query(
            "DELETE FROM orders WHERE id = ?", [id]
        );
        res.json({message: "Pedido eliminado correctamente"});
    }catch(error){
        console.error(error);
        res.status(500).json({error: "Error al eliminar el pedido"});
    }
};