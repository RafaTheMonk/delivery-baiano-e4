import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import app from "../../src/app.js";
import pool from "../../src/db.js";

let servidor;

before(async () => {
  await new Promise((resolver) => {
    servidor = app.listen(0, resolver);
  });
});

after(async () => {
  if (servidor) {
    servidor.close();
  }
  await pool.end();
});

function url(caminho) {
  const porta = servidor.address().port;
  return `http://localhost:${porta}${caminho}`;
}

test("GET /saude diz a versão e se o banco responde", async () => {
  const resposta = await fetch(url("/saude"));
  const corpo = await resposta.json();
  const pacote = JSON.parse(readFileSync("C:/Users/anabe/delivery-baiano-e4/package.json", "utf8"));

  assert.equal(corpo.versao, pacote.version);
  assert.equal(resposta.status, corpo.banco === "ok" ? 200 : 503);
});
