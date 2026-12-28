![Pedro Henrique Mesquita — Qualidade de Software, automação de testes web, APIs e dados](./banner.svg)

Sou o Pedro. Trabalho com **qualidade de software** e automatizo testes de interface e de API em JavaScript. Gosto de começar pela regra de negócio e descobrir qual cenário faria um defeito passar despercebido.

## Como trabalho

- **Web · Cypress e Playwright** — valido jornadas de ponta a ponta e comparo o que aparece na tela com a resposta da API.
- **APIs · Cypress e Postman** — testo operações de criação, consulta, atualização e exclusão. Verifico o conteúdo da resposta, inclusive quando a rejeição é o comportamento esperado.
- **Dados · SQL e PostgreSQL** — preparo cenários, confiro o estado dos registros e uso dados sintéticos em demonstrações.

## Um teste que faz diferença

Imagine um produto com **8 unidades** em estoque. A regra permite reservar até o saldo disponível. Testar apenas 7 e 9 unidades deixa escapar um erro: o sistema pode estar rejeitando uma reserva de exatamente 8.

<details>
<summary><strong>Ver o teste de fronteira em JavaScript</strong></summary>

O exemplo é independente e usa apenas o Node.js. Salve como `reserva.test.cjs` e execute `node --test reserva.test.cjs`.

```js
const { test } = require("node:test");
const assert = require("node:assert/strict");

function podeReservar(saldo, quantidade) {
  return Number.isInteger(quantidade) && quantidade > 0 && quantidade <= saldo;
}

const saldo = 8;
for (const [quantidade, esperado] of [[7, true], [8, true], [9, false], [0, false]]) {
  test(`Reserva de ${quantidade} com saldo ${saldo}`, () => {
    assert.equal(podeReservar(saldo, quantidade), esperado);
  });
}
```

Troque `<=` por `<` e rode novamente. Só o teste de 8 unidades deve falhar. Essa falha mostra exatamente qual parte da regra mudou.

</details>

## Prática de automação

No meu projeto de estudos com Cypress, separei **5 testes de interface e 5 de API**. Na interface, uso `cy.intercept()` para acompanhar as chamadas disparadas pela página. Na API, uso `cy.request()` para testar o serviço diretamente e isolar a origem de uma falha.

Também mantenho um [fork do curso Cypress, do Zero à Nuvem](https://github.com/pedrok123/cypress-do-zero-a-nuvem), da Escola Talking About Testing, como material de estudo.
