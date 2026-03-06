const items = {
  qty1: { qty: 1, unitPrice: 34.90 },
  qty2: { qty: 1, unitPrice: 18.50 }
};

const ENTREGA = 5.99;
let desconto = 0;

function changeQty(id, delta, unitPrice) {
  items[id].qty = Math.max(0, items[id].qty + delta);
  document.getElementById(id).textContent = items[id].qty;
  const priceId = id.replace('qty', 'price');
  document.getElementById(priceId).textContent = fmt(items[id].qty * unitPrice);
  updateTotals();
}

function updateTotals() {
  const sub = Object.values(items).reduce((a, i) => a + i.qty * i.unitPrice, 0);
  const total = sub + ENTREGA - desconto;
  document.getElementById('subtotal').textContent = fmt(sub);
  document.getElementById('total').textContent = fmt(Math.max(total, ENTREGA));
}

function fmt(val) {
  return 'R$ ' + val.toFixed(2).replace('.', ',');
}

function selectPayment(el) {
  document.querySelectorAll('.payment-option').forEach(o => {
    o.classList.remove('active');
    o.querySelector('.dot').classList.add('hidden');
  });
  el.classList.add('active');
  el.querySelector('.dot').classList.remove('hidden');
}

function toggleCupom() {
  const area = document.getElementById('cupomArea');
  area.classList.toggle('show');
}

function aplicarCupom() {
  const code = document.getElementById('cupomInput').value.trim().toUpperCase();
  const msg = document.getElementById('cupomMsg');
  if (code === 'FACUL10') {
    desconto = 5;
    msg.textContent = '✅ Cupom FACUL10 aplicado! −R$ 5,00';
    msg.style.color = 'green';
    msg.style.display = 'block';
    updateTotals();
  } else {
    msg.textContent = '❌ Cupom inválido.';
    msg.style.color = 'red';
    msg.style.display = 'block';
  }
}

function finalizarPedido() {
  document.getElementById('modalOverlay').classList.add('show');
}

function fecharModal() {
  document.getElementById('modalOverlay').classList.remove('show');
}