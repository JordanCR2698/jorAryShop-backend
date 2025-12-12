import db from '../db.js';

db.query(
    `CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        product_name VARCHAR(255),
        quantity INT,
        price DECIMAL(10, 2),
        total DECIMAL(10, 2),
        status VARCHAR(50) DEFAULT 'pendiente',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )`
);

const Order = {
    create: (order, callback) => {
        const sql = `INSERT INTO orders (user_id, product_name, quantity, price, total, status)VALUES(?, ?, ?, ?, ?, ?)`;
        const values = [
            order.user_id,
            order.product_name,
            order.quantity,
            order.price,
            order.total,
            order.status || 'pendiente'
        ];
        db.query(sql, values, callback);
    },
    getAll: (callback) => {
        db.query('SELECT * FROM orders', callback);
    },
    getById:(id, callback)=>{
        db.query('SELECT * FROM orders WHERE id=?',[id], callback);
    },
    getByUser:(user_id, callback)=>{
        db.query('SELECT * FROM orders WHERE user_id=?',[user_id], callback);
    },
    updateStatus:(id, status, callback)=>{
        db.query('UPDATE orders SET status = ? WHERE id=?',[status,id], callback);
    },
    delete:(id, callback)=>{
        db.query('DELETE FROM orders WHERE id=?',[id], callback);
    }
};

export default Order;