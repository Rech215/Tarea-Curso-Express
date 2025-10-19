// app.js

const express = require('express');
const cors = require('cors'); // <-- Lo importamos aquí
const { PORT } = require("./config"); // <-- Importamos PORT desde config.js


// IMPORTAR RUTAS (asegúrate que los nombres coincidan con tus archivos)
const profileRoutes = require('./routes/profiles.routes');
const categoryRoutes = require('./routes/categories.routes');
const userRoutes = require('./routes/users.routes');
const stateRoutes = require('./routes/states.routes');
const newsRoutes = require('./routes/news.routes');
const authRoutes = require('./routes/AuthRoute');

const app = express();


app.use(cors());

app.use(express.json({ limit: '50mb' }));

// USAR LAS RUTAS (con prefijos unificados en español)
app.use('/api/profiles', profileRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/users', userRoutes);
app.use('/api/states', stateRoutes);
app.use('/api/news', newsRoutes); // <-- URL correcta
app.use('/api/auth', authRoutes);     // <-- URL correcta


app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ' + PORT);
});

module.exports = app;