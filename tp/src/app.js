const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const routes = require('./routes');

require('dotenv').config();

const app = express();

const corsOptions = {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

//Enpoint de peliculas 
app.use('/api', routes);

// Endpoint de prueba
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date() });
});

app.get('/', (req, res) => {
    res.json({ message: 'API Nodo Cine funcionando' });
});

// Conectar a MongoDB y levantar el servidor
connectDB();

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});