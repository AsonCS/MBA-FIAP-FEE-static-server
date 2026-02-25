/**
 * O Express.js é um framework web minimalista e flexível para Node.js, 
 * usado para criar servidores HTTP e APIs de forma simples e estruturada.
 */

const express = require('express');
const path = require('path');
const app = express();

const directory = path.join(__dirname, 'public'); // gera o caminho completo do diretório

app.use(express.static(directory)); // define o diretório de arquivos estáticos

// muito usada para demonstrar que um serviço está up e running
app.get('/health', (req, res) => {
    // Add logic here to check database connectivity, etc.
    const healthStatus = {
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date(),
        // potentially other checks
    };
    res.status(200).send(healthStatus);
});

const port = process.env.PORT || 8080
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}/health`);
}); 
