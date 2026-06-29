const express = require('express');
const app = express();
const PORT = 3000;

// Ruta principal (cuando entran a la página)
app.get('/', (req, res) => {
    res.send('<h1>¡Mi primer servidor Express funcionando con éxito! 🚀</h1>');
});

// El servidor se queda "escuchando" en el puerto 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`);
});
//Esta es la primera rama que he creado