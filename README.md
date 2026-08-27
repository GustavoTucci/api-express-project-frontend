# Frontend de Data e Hora

Interface web responsiva que exibe a data e a hora fornecidas pela API Express. O projeto é estático, não exige processo de build e está publicado no Vercel.

| Ambiente | Endereço |
| --- | --- |
| Repositório | [github.com/GustavoTucci/api-express-project-frontend](https://github.com/GustavoTucci/api-express-project-frontend) |
| Produção | [api-express-project-frontend.vercel.app](https://api-express-project-frontend.vercel.app/) |
| API consumida | [api-express-project-backend.onrender.com](https://api-express-project-backend.onrender.com) |

## Funcionalidades

- Consulta da data e hora pela API
- Atualização manual e automática a cada 30 segundos
- Indicador de status da conexão
- Tema claro e escuro com preferência persistida
- Layout responsivo para desktop e mobile

## Stack

- HTML5
- CSS3
- JavaScript moderno
- Fetch API

## Início rápido

1. Inicie a API local ou use a versão de produção.
2. Abra `index.html` no navegador ou use o Live Server do VS Code.

Para executar com o backend local, confirme em `config.js`:

```js
window.API_URL = 'http://localhost:3000';
```

Para produção, utilize:

```js
window.API_URL = 'https://api-express-project-backend.onrender.com';
```

Não adicione uma barra no final da URL.

## Integração com a API

O arquivo `script.js` envia uma requisição `GET /` para o endereço definido em `config.js`. A resposta JSON é interpretada e o campo `date` é separado em data e hora para atualização da interface. O backend autoriza a requisição cross-origin por meio do CORS.

## Deploy no Vercel

1. Crie um repositório contendo os arquivos deste frontend.
2. No Vercel, selecione **Add New > Project** e importe o repositório.
3. Escolha **Other** como framework.
4. Deixe os comandos de build vazios.
5. Publique o projeto.

Como o projeto é composto apenas por arquivos estáticos, nenhuma etapa de compilação é necessária.

## Estrutura

```text
frontend/
├── config.js
├── index.html
├── script.js
├── styles.css
├── .gitignore
└── README.md
```

## Licença

Projeto desenvolvido para fins educacionais.
