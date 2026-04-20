const express = require('express');
const app = express();
const PORT = 3000; // Le port sur lequel le serveur écoute [cite: 159]

// Route de base : Requête GET classique
app.get('/', (req, res) => {
    // Le serveur renvoie une réponse avec le code 200 OK 
    res.status(200).send('<h1>Bienvenue sur le Serveur de Formation !</h1>');
});

// Route Simulation Erreur 500 (La cuisine est en feu) 
app.get('/crash', (req, res) => {
    res.status(500).send('Erreur Interne : Le serveur a un problème technique.');
});

app.listen(PORT, () => {
    console.log(`Le serveur est lancé sur http://localhost:${PORT}`);
});