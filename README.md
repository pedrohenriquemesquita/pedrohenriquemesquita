<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/pedrohenriquemesquita/pedrohenriquemesquita/main/banner-mobile.svg">
  <img width="100%" alt="Pedro Henrique Mesquita — Qualidade de software e automação de testes" src="./banner.svg">
</picture>

[**LinkedIn**](https://www.linkedin.com/in/pedro-henrique-dos-santos-mesquita-913431274/) &nbsp;·&nbsp; [**Ver testes de API**](https://github.com/pedrohenriquemesquita/pedrohenriquemesquita/blob/main/reserva.test.cjs)

Sou o Pedro. Trabalho com **QA e automação de testes em JavaScript**. Quando uma operação falha, gosto de investigar duas coisas: o que a pessoa viu na tela e o que mudou nos dados.

## A API recusou a reserva. E o estoque?

Há **8 unidades** disponíveis. Alguém tenta reservar **9**. A API responde `409 Conflict`, como esperado. Se o teste terminar aqui, ele passa mesmo que o sistema tenha zerado o estoque.

Por isso, depois do `POST /reservas`, faço um `GET /estoque`. A resposta precisa mostrar as mesmas **8 unidades**.

<details>
<summary><strong>Rodar os 6 cenários e reproduzir o defeito</strong></summary>

Com Node.js 20 ou superior, baixe [reserva.test.cjs](https://github.com/pedrohenriquemesquita/pedrohenriquemesquita/raw/refs/heads/main/reserva.test.cjs) e execute os comandos na pasta do arquivo. A API roda localmente com dados fictícios, sem instalar pacotes.

```sh
node reserva.test.cjs
node reserva.test.cjs --simular-falha
```

O primeiro comando testa quantidades abaixo, no limite e acima do saldo, além de zero, número negativo e fração. **Os 6 testes passam.**

O segundo ativa um defeito proposital. **Só o caso de 9 unidades falha**: a API ainda devolve `409`, mas a consulta encontra `0` em vez de `8`.

</details>

## Como trabalho

- **Web · Cypress e Playwright** — reproduzo a jornada do usuário e comparo o que a tela exibe com a resposta da API.
- **APIs · Postman e JavaScript** — testo regras de negócio, valores no limite e o efeito de operações recusadas.
- **Dados · SQL e PostgreSQL** — comparo os registros antes e depois do teste para identificar alterações indevidas.
