const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

const usuarioEsperado = 'João';
const senhaEsperada = '123456';

app.post('/login', (req, res) => {
    const { usuario, senha } = req.body;

    // Verifica se todos os campos foram enviados corretamente
    if (!usuario || !senha) {
        return res.status(400).json({ erro: 'Usuário e senha são obrigatórios.' });
    }

    // Verifica se o usuário está certo
    if (usuario !== usuarioEsperado) {
        return res.status(401).json({ erro: `Usuário "${usuario}" não encontrado.` });
    }

    // Verifica se a senha está certa
    if (senha !== senhaEsperada) {
        return res.status(401).json({ erro: `Senha incorreta para o usuário "${usuario}".` });
    }

    // Se deu tudo certo o login vai ser realizado
    res.status(200).json({ mensagem: `Login realizado com sucesso! Bem-vindo, ${usuario}.` });
});

// Sempre a última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
