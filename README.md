# PokéBusca — Buscador Pokémon com API

Projeto acadêmico desenvolvido com **React**, **Vite** e **Tailwind CSS**. A aplicação consome a API pública [PokéAPI](https://pokeapi.co/) para pesquisar Pokémon por nome ou número.

## Funcionalidades

- Busca por nome ou número do Pokémon.
- Carregamento inicial de Pikachu usando `useEffect`.
- Busca acionada pelo envio do formulário.
- Estado de carregamento com spinner.
- Tratamento de erro de conexão e de respostas HTTP.
- Estado amigável para Pokémon não encontrado (404), com botão para limpar.
- Cards com imagem, tipo, altura, peso, experiência e atributos base.
- Atalhos para pesquisar alguns Pokémon.

## Tecnologias

- React 18
- Vite
- Tailwind CSS 3
- PokéAPI
- Fetch API com `async/await`

## Como executar

É necessário ter Node.js instalado. Dentro da pasta do projeto, execute:

```bash
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite (normalmente `http://localhost:5173`).

Para verificar a compilação de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
src/
├── App.jsx
├── main.jsx
├── index.css
└── components/
    ├── Feedback.jsx
    ├── Loading.jsx
    └── PokemonCard.jsx
```

## Parte 1 — Função assíncrona e useEffect

A função `buscarPokemon` utiliza `async/await` para fazer uma requisição com `fetch` à PokéAPI. No carregamento inicial, um `useEffect` chama uma função assíncrona interna para buscar o Pikachu. O efeito também utiliza `AbortController` para cancelar a requisição caso o componente seja desmontado.

## Parte 2 — Formulário e estados da requisição

O campo de pesquisa é controlado com `useState`. Quando o formulário é enviado, a busca é executada pela função do evento, conforme a orientação da atividade. A interface apresenta três estados principais:

- **Loading:** spinner enquanto a requisição está em andamento.
- **Error:** mensagem amigável para falhas de conexão ou respostas HTTP inesperadas.
- **Success:** card com as informações recebidas da API.

## Parte 3 — Vazio / Não encontrado

Quando a API responde com status 404, a aplicação identifica o caso e mostra uma tela específica informando que o Pokémon não foi encontrado. O botão **Limpar busca** reseta o resultado e permite iniciar uma nova pesquisa.

## Parte 4 — Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API? Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

O `useEffect` é apropriado para chamadas de API que precisam acontecer como consequência de um ciclo de vida ou de uma mudança observada no componente, como carregar dados iniciais quando a tela é aberta. Ele permite executar esse efeito depois da renderização e controlar quando ele deve acontecer por meio do array de dependências. Porém, quando a chamada depende diretamente de uma ação do usuário, como o envio de um formulário, ela deve ficar na função do evento, evitando requisições desnecessárias.

O `try/catch` permite executar uma operação que pode falhar e tratar o erro sem deixar a aplicação quebrar. Com `fetch`, erros de rede, como falta de conexão, são rejeitados e podem ser capturados pelo `catch`. Já respostas HTTP como 404 ou 500 não fazem o `fetch` lançar erro automaticamente. Por isso, precisamos verificar `response.ok`: se for `false`, lançamos um erro manualmente e tratamos a situação. Assim, a interface consegue diferenciar uma resposta bem-sucedida, um recurso não encontrado e uma falha na comunicação.

## Publicar no GitHub

1. Crie um repositório no GitHub com o nome `pokedex-react`.
2. Extraia os arquivos deste projeto para uma pasta no computador.
3. Abra o terminal dentro da pasta e execute:

```bash
git init
git add .
git commit -m "Cria buscador Pokémon com consumo de API"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/pokedex-react.git
git push -u origin main
```

4. Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub.
5. Copie o link do repositório e inclua-o na entrega da atividade.

> Observação: é necessária uma conexão com a internet para consultar a PokéAPI. Os dados não são armazenados em banco de dados.
