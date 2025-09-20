import express from 'express'
import mysql from 'mysql2/promise'
const app = express();

// Alterado de createConnection para createPool
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'senai',
    database: 'api_node'
});

app.get("/", (req, res) => {
    res.send("Olá Mundo")
})

app.get("/usuarios", async (req, res) => {
    try {
        // Utilizando a pool para realizar a consulta
        const [results] = await pool.query(
            'SELECT * FROM usuario'
        );
        res.json(results);
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro ao acessar o banco de dados.");
    }
})

app.get("/usuarios/:id", async (req, res) => {
    const { id } = req.params;  // Extrair o 'id' da URL
    
    try {
        // Utilizando a pool para realizar a consulta
        const [results] = await pool.query(
            'SELECT * FROM usuario WHERE id = ?', [id]  // Passando o id corretamente como parâmetro
        );
        
        if (results.length === 0) {
            return res.status(404).send("Usuário não encontrado.");
        }

        res.json(results[0]);  // Retorna o primeiro usuário encontrado
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro ao acessar o banco de dados.");
    }
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`)
})

