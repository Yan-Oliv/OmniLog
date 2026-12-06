// Cofre do "Lembrar login" (navegador).
//
// A senha é cifrada com AES-GCM 256 usando uma chave criada pelo próprio navegador como
// NÃO EXPORTÁVEL (extractable = false) e guardada no IndexedDB deste site. Os bytes da chave
// nunca ficam acessíveis: nem a página, nem extensões, nem quem copiar os arquivos do perfil
// consegue lê-los; só o navegador cifra/decifra para esta origem. O e-mail entra como dado
// autenticado (AAD): a senha cifrada não pode ser reaproveitada para outra conta.
(function () {
  'use strict';

  var BANCO = 'omnyalog-cofre';
  var TABELA = 'cofre';
  var VALIDADE_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias desde o último login com sucesso

  function abrir() {
    return new Promise(function (ok, erro) {
      var req = indexedDB.open(BANCO, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore(TABELA); };
      req.onsuccess = function () { ok(req.result); };
      req.onerror = function () { erro(req.error); };
    });
  }

  function operar(modo, fn) {
    return abrir().then(function (db) {
      return new Promise(function (ok, erro) {
        var tx = db.transaction(TABELA, modo);
        var req = fn(tx.objectStore(TABELA));
        tx.oncomplete = function () { db.close(); ok(req ? req.result : undefined); };
        tx.onerror = function () { db.close(); erro(tx.error); };
        tx.onabort = function () { db.close(); erro(tx.error); };
      });
    });
  }

  function obterChave(criar) {
    return operar('readonly', function (s) { return s.get('chave'); }).then(function (chave) {
      if (chave || !criar) return chave || null;
      return crypto.subtle
        .generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'])
        .then(function (nova) {
          return operar('readwrite', function (s) { return s.put(nova, 'chave'); }).then(function () { return nova; });
        });
    });
  }

  function bytes(texto) { return new TextEncoder().encode(texto); }

  function apagar() {
    // Remove a senha e também a chave: o próximo "lembrar" gera uma chave nova.
    return operar('readwrite', function (s) { s.delete('login'); return s.delete('chave'); })
      .then(function () { return true; })
      .catch(function () { return false; });
  }

  window.omnyaCofre = {
    disponivel: function () {
      return !!(window.indexedDB && window.crypto && window.crypto.subtle && window.isSecureContext);
    },

    salvar: function (email, senha) {
      email = String(email || '').trim().toLowerCase();
      if (!email || !senha) return Promise.resolve(false);
      return obterChave(true).then(function (chave) {
        var iv = crypto.getRandomValues(new Uint8Array(12));
        return crypto.subtle
          .encrypt({ name: 'AES-GCM', iv: iv, additionalData: bytes(email) }, chave, bytes(senha))
          .then(function (cifrado) {
            var registro = { email: email, iv: iv, dado: new Uint8Array(cifrado), salvo_em: Date.now() };
            return operar('readwrite', function (s) { return s.put(registro, 'login'); });
          });
      }).then(function () { return true; }).catch(function () { return false; });
    },

    // Devolve a senha se houver uma salva para ESTE e-mail e dentro da validade; senão null.
    ler: function (email) {
      email = String(email || '').trim().toLowerCase();
      return Promise.all([
        operar('readonly', function (s) { return s.get('login'); }),
        obterChave(false),
      ]).then(function (r) {
        var registro = r[0], chave = r[1];
        if (!registro || !chave || registro.email !== email) return null;
        if (Date.now() - registro.salvo_em > VALIDADE_MS) return apagar().then(function () { return null; });
        return crypto.subtle
          .decrypt({ name: 'AES-GCM', iv: registro.iv, additionalData: bytes(email) }, chave, registro.dado)
          .then(function (claro) { return new TextDecoder().decode(claro); });
      }).catch(function () { return null; });
    },

    apagar: apagar,
  };
})();
