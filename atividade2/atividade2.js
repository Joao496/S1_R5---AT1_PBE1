//Essas são as chaves
const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

// Para ver se o servidor está funcionando
app.get('/soma', (req, res) => {
    res.send('Servidor funcionando!');
});

app.post('/soma', (req, res) => {
    const { num1, num2, num3 } = req.body;

    if (num1 === undefined || num2 === undefined || num3 === undefined) {
        return res.status(400).json({ mensagem: 'Por favor, envie os 3 números: num1, num2 e num3.' });
    }

    const n1 = Number(num1);
    const n2 = Number(num2);
    const n3 = Number(num3);

    // Verifica se todos são números
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        return res.status(400).json({ mensagem: 'Todos os valores devem ser números válidos.' });
    }

    // Calcula a soma
    const resultado = n1 + n2 + n3;

    res.json({ resultado });
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
