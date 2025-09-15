//Essas são as chaves
const express = require('express');
const app = express();
const PORT = 8081
//Essas são as chaves

app.use(express.json());

//Esse é o status que o site está funcionando corretamento
app.get('/mensagem', (req, res) => {
    res.status(200).send('Site funcionando!');
});

//Esse é o post onde vai aparacer o nome, idade e qual o time favorito dele, tem os status de erro,erro no servidor e se deu certo e etc
app.post('/mensagem', (req, res) => {
    try {
        const { nome, idade, time } = req.body;

        if (!nome || !idade || !time) {
            return res.status(400).json({ error: 'Envie seu nome,Sua idade e Seu time favorito' });
        }

        const mensagem = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}!`;
        res.status(201).json({ mensagem });
    } catch (error) {
        res.status(500).json({ error: 'Erro interno no servidor' });
    }
});
//Essa é sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});