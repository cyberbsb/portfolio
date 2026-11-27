/* Portfólio: rotina de Kaprekar + ano do rodapé */
(function () {
  'use strict';

  var META = 6174;
  var form = document.getElementById('kaprekar-form');
  var campo = document.getElementById('kaprekar-numero');
  var lista = document.getElementById('kaprekar-passos');
  var msg = document.getElementById('kaprekar-msg');

  function pad4(n) {
    return String(n).padStart(4, '0');
  }

  // Executa a rotina e devolve a lista de passos até chegar em 6174
  function rotina(inicio) {
    var passos = [];
    var atual = inicio;
    while (atual !== META && passos.length < 10) {
      var digitos = pad4(atual).split('').sort();
      var crescente = digitos.join('');
      var decrescente = digitos.slice().reverse().join('');
      var resultado = parseInt(decrescente, 10) - parseInt(crescente, 10);
      passos.push({ maior: decrescente, menor: crescente, resultado: resultado });
      atual = resultado;
    }
    return passos;
  }

  function mostrarErro(texto) {
    lista.innerHTML = '';
    msg.textContent = texto;
    msg.classList.add('erro');
  }

  function calcular() {
    var valor = campo.value.trim();
    msg.classList.remove('erro');

    if (!/^\d{4}$/.test(valor)) {
      mostrarErro('Digite exatamente 4 números.');
      return;
    }
    if (/^(\d)\1{3}$/.test(valor)) {
      mostrarErro('Use um número com pelo menos dois dígitos diferentes. Exemplo: 3524.');
      return;
    }

    var numero = parseInt(valor, 10);
    var passos = rotina(numero);

    lista.innerHTML = '';
    passos.forEach(function (p, i) {
      var li = document.createElement('li');
      li.style.setProperty('--i', i);
      li.appendChild(document.createTextNode(p.maior + ' \u2212 ' + p.menor + ' = '));
      var resultado = document.createElement('span');
      resultado.textContent = pad4(p.resultado);
      li.appendChild(resultado);
      if (p.resultado === META) { li.classList.add('final'); }
      lista.appendChild(li);
    });

    if (numero === META) {
      msg.textContent = '6174 já é o ponto final da rotina.';
    } else {
      msg.textContent = passos.length + (passos.length === 1 ? ' passo' : ' passos') + ' até chegar em 6174.';
    }
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      calcular();
    });
    // Aceita apenas números enquanto digita
    campo.addEventListener('input', function () {
      campo.value = campo.value.replace(/\D/g, '').slice(0, 4);
    });
    calcular();
  }

  var ano = document.getElementById('ano');
  if (ano) { ano.textContent = new Date().getFullYear(); }
})();
