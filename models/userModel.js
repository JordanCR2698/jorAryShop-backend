import {db} from "../db.js";

export const createUser = async ({name, email, password})=>{const [result]=await db.query(
    "INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, NOW())", [name, email, password]
);
    return result.insertId;
};

export const getUserById = async (id) =>{
    const[rows] = await db.query(
        "SELECT id, name, email, password, created_at FROM users WHERE id = ? LIMIT 1", [id]
    );
    return rows.length ? rows[0] : null;
};

export const getUserByEmail = async (email) =>{
    const[rows] = await db.query(
        "SELECT id, name, email, password, created_at FROM users WHERE email = ? LIMIT 1", [email]
    );
    return rows.length ? rows[0] : null;
};

export const listUsers = async (limit = 100)=>{
    const[rows] = await db.query(
        "SELECT id, name, email, created_at FROM users ORDER BY created_at DESC LIMIT ?", [Number(limit)]
    );
    return rows;
};