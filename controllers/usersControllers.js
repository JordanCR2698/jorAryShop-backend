import {db} from "../db.js";
import bcrypt from "bcryptjs";
import { createUser, getUserByEmail, getUserById, listUsers } from "../models/userModel.js";
// import jwt from "jsonwebtoken";

//Registrar usuario
export const registerUser = async (req, res)=>{
    try{
        const{name, email, password} = req.body;
        if(!email||!password) 
            return res.status(400).json ({error: "Email y password son requeridos"});

        const existing = await getUserByEmail(email);
        if(existing) 
            return res.status(400).json({error: "El correo ya está registrado"});
        
        const hashed = await bcrypt.hash(password, 10);
        const insertId = await createUser ({name: name || null, email, password: hashed});

        const user = await getUserById(insertId);
        return res.status(201).json({message: "Ususario creado", user});
    }catch (err) {
        console.error("registerUser error:", err);
        return res.status(500).json({error: "Error al registrar el usuario"});
    }
};

//Iniciar sesion 
export const loginUser = async (req, res)=>{
    try{
        const{email, password} = req.body;
        if(!email||!password) 
            return res.status(400).json ({error: "Email y password son requeridos"});

        const user = await getUserByEmail(email);
        if (!user) return
        res.status(404).json({error: "Usuario no encontrado"});

        const validPassword = await bcrypt.compare(password, user.password);
        if(!validPassword) return
        res.status(401).json({error: "Contraseña incorrecta"});

        //remover contraseña antes de retornar
        const {password: _, ...userWithoutPassword} = user;
        return res.json({message: "Login exitoso", user: userWithoutPassword});
    }catch(err){
        console.error("loginUser error:", err);
        return res.status(500).json({error: "Error al iniciar sesión"});
    }
};

//Obtener perfil de usuario 
export const getUserProfile = async(req, res)=> {
    try{
        const {id} = req.params;
        if(!id) 
            return res.status(400).json({error: "id de usuario requerido"});

        const user = await getUserById(id);
        if(!user) 
            return res.status(404).json({error: "Usuario no encontrado"});

        return res.json(user);
    }catch(err){
        console.error("getUserProfile error:", err);
        return res.status(500).json({error:"Error al obtener el perfil"});
    }
};

//Lista de usuario solo para desarrollo admin
export const getUserList = async (req, res)=>{
    try{
        const limit = req.query.limit || 100;
        const users = await listUsers(limit);
        return res.json(users);
    }catch(err){
        console.error("getUserList error:", err);
        return res.status(500).json({error: "Error al listar usuarios"});
    }
};