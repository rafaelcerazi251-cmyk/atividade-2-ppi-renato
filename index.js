import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const app = express();
app.use(express.urlencoded({ extended: true }));

let listaLivros = [];

// CSS GLOBAL EMBUTIDO
const css = `
    body {
        font-family: Arial, Helvetica, sans-serif;
        background: #f4f6f8;
        margin: 0;
        padding: 0;
    }

    h1 {
        color: #333;
        text-align: center;
    }

    .container {
        width: 500px;
        margin: 40px auto;
        background: white;
        padding: 25px;
        border-radius: 10px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    a {
        text-decoration: none;
        color: white;
        background: #007bff;
        padding: 8px 14px;
        border-radius: 6px;
        display: inline-block;
    }

    a:hover { background: #0056b3; }

    input {
        width: 100%;
        padding: 8px;
        margin-top: 5px;
        border-radius: 5px;
        border: 1px solid #ccc;
    }

    button {
        background: #28a745;
        color: white;
        padding: 10px;
        border: none;
        border-radius: 6px;
        width: 100%;
        font-size: 16px;
        cursor: pointer;
    }

    button:hover { background: #218838; }

    table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 20px;
    }

    th {
        background: #007bff;
        color: white;
        padding: 10px;
    }

    td {
        padding: 10px;
        text-align: center;
    }

    tr:nth-child(even) { background: #f2f2f2; }

    .links {
        text-align: center;
        margin-top: 20px;
    }
`;

// FUNÇÃO PRA GERAR HTML PADRÃO
function paginaBase(conteudo, titulo="Sistema Biblioteca"){
    return `
    <html>
        <head>
            <meta charset="UTF-8">
            <title>${titulo}</title>
            <style>${css}</style>
        </head>
        <body>
            <div class="container">
                ${conteudo}
            </div>
        </body>
    </html>
    `;
}

// HOME
app.get('/', (req, res) => {
    const html = `
        <h1>📚 Sistema de Biblioteca</h1>
        <div class="links">
            <a href="/livro">Cadastrar Livro</a>
            <br><br>
            <a href="/listaLivros">Ver Lista de Livros</a>
        </div>
    `;
    res.send(paginaBase(html));
});

// FORMULÁRIO
app.get('/livro', (req, res) => {
    const html = `
        <h1>Cadastro de Livro</h1>

        <form method="POST" action="/livro">
            <label>Título:</label>
            <input type="text" name="titulo" required>

            <br><br>
            <label>Autor:</label>
            <input type="text" name="autor" required>

            <br><br>
            <label>Ano:</label>
            <input type="number" name="ano" required>

            <br><br>
            <button type="submit">Cadastrar</button>
        </form>

        <div class="links">
            <br>
            <a href="/">Voltar</a>
        </div>
    `;
    res.send(paginaBase(html, "Cadastrar Livro"));
});

// RECEBE DADOS
app.post('/livro', (req, res) => {
    const { titulo, autor, ano } = req.body;

    listaLivros.push({ titulo, autor, ano });
    res.redirect('/listaLivros');
});

// LISTA LIVROS
app.get('/listaLivros', (req, res) => {

    let linhas = "";
    for (let livro of listaLivros) {
        linhas += `
            <tr>
                <td>${livro.titulo}</td>
                <td>${livro.autor}</td>
                <td>${livro.ano}</td>
            </tr>
        `;
    }

    const html = `
        <h1>Livros Cadastrados</h1>

        <table border="1">
            <tr>
                <th>Título</th>
                <th>Autor</th>
                <th>Ano</th>
            </tr>
            ${linhas}
        </table>

        <div class="links">
            <br>
            <a href="/livro">Cadastrar Novo Livro</a>
            <br><br>
            <a href="/">Voltar</a>
        </div>
    `;

    res.send(paginaBase(html, "Lista de Livros"));
});

// SERVIDOR
app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});