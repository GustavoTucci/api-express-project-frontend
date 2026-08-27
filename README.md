# Frontend de Data e Hora

Interface web responsiva para consulta e visualização da data e da hora atuais. A aplicação consome a API Express hospedada no Render e pode ser publicada como um site estático no Vercel.

## Funcionalidades

- Exibição da data e hora retornadas pela API
- Atualização manual por botão
- Atualização automática a cada 30 segundos
- Indicador visual de conexão
- Layout responsivo para desktop e dispositivos móveis

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Fetch API

## Configuração da API

O endereço do backend está centralizado em `config.js`:

```js
window.API_URL = 'http://localhost:3000';
```

Para produção, substitua pelo endereço público criado no Render:

```js
window.API_URL = 'https://api-express-project-backend.onrender.com';
```

Não inclua uma barra (`/`) no final da URL.

## Execução local

1. Inicie o backend localmente na porta `3000`.
2. Abra `index.html` em um navegador ou use o Live Server do VS Code.

O frontend fará a consulta para `http://localhost:3000/`.

## Deploy no Vercel

1. Crie um repositório contendo apenas os arquivos desta pasta.
2. No Vercel, selecione **Add New > Project**.
3. Importe o repositório do frontend.
4. Selecione **Other** como framework.
5. Deixe os comandos de build vazios.
6. Publique o projeto.

Antes do deploy, confirme que `config.js` está apontando para a URL pública do backend no Render.

## Estrutura

```text
frontend/
├── config.js
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Integração

O frontend consulta o endpoint `GET /` do backend e utiliza o campo `date` da resposta para preencher a data e a hora na interface. O backend permite requisições de origens diferentes por meio do CORS.

## Licença

Projeto desenvolvido para fins educacionais.
