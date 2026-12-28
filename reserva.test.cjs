// Demonstração local com dados fictícios. Requer Node.js 20 ou superior.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { once } = require('node:events');

const simularFalha = process.argv.includes('--simular-falha');

// Cada cenário cria uma API de teste com estoque próprio, sem serviços externos.
function criarApi() {
  let saldo = 8;
  return createServer(async (req, res) => {
    function responder(status, dados) {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(dados));
    }

    if (req.method === 'GET' && req.url === '/estoque') {
      return responder(200, { saldo });
    }
    if (req.method !== 'POST' || req.url !== '/reservas') {
      return responder(404, { erro: 'Rota não encontrada' });
    }

    let corpo = '';
    for await (const trecho of req) corpo += trecho;
    let quantidade;
    try {
      quantidade = JSON.parse(corpo)?.quantidade;
    } catch {
      return responder(400, { erro: 'JSON inválido' });
    }
    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      return responder(422, { erro: 'Quantidade inválida' });
    }
    if (quantidade > saldo) {
      // Defeito intencional: a resposta continua correta, mas o saldo é alterado.
      if (simularFalha) saldo = 0;
      return responder(409, { erro: 'Estoque insuficiente' });
    }
    saldo -= quantidade;
    responder(201, { reservadas: quantidade });
  });
}

const cenarios = [
  { quantidade: 7, status: 201, saldoFinal: 1 },
  { quantidade: 8, status: 201, saldoFinal: 0 },
  { quantidade: 9, status: 409, saldoFinal: 8 },
  { quantidade: 0, status: 422, saldoFinal: 8 },
  { quantidade: -1, status: 422, saldoFinal: 8 },
  { quantidade: 1.5, status: 422, saldoFinal: 8 },
];

for (const { quantidade, status, saldoFinal } of cenarios) {
  test(`Reserva de ${quantidade} com saldo 8 → HTTP ${status}, saldo ${saldoFinal}`, async (t) => {
    const api = criarApi();
    api.listen(0, '127.0.0.1');
    await once(api, 'listening');
    t.after(() => api.close());
    const url = `http://127.0.0.1:${api.address().port}`;

    const reserva = await fetch(`${url}/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantidade }),
    });
    assert.equal(reserva.status, status);
    const resposta = await reserva.json();
    if (status === 201) assert.equal(resposta.reservadas, quantidade);
    if (status === 409) assert.equal(resposta.erro, 'Estoque insuficiente');
    if (status === 422) assert.equal(resposta.erro, 'Quantidade inválida');

    // Uma segunda requisição verifica o efeito real da operação.
    const estoque = await fetch(`${url}/estoque`);
    assert.equal(estoque.status, 200);
    assert.equal((await estoque.json()).saldo, saldoFinal, 'Saldo incorreto após a reserva');
  });
}
