// Agenda de medicação
// Lista de medicamentos com horário e dose. Destaca a próxima dose pendente,
// marca doses atrasadas e salva tudo no navegador (localStorage).

const STORAGE_KEY = 'agenda-medicacao';

const SAMPLE = [
  { id: 1, name: 'Dipirona', dose: '500 mg', time: '08:00', given: true },
  { id: 2, name: 'Amoxicilina', dose: '875 mg', time: '14:00', given: false },
  { id: 3, name: 'Losartana', dose: '50 mg', time: '20:00', given: false },
  { id: 4, name: 'Omeprazol', dose: '20 mg', time: '07:00', given: true },
];

let meds = load();
let query = '';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) { /* localStorage indisponível */ }
  return structuredClone(SAMPLE);
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(meds)); } catch (e) {}
}

const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

// Hora atual no formato "HH:MM", comparável como texto com os horários da lista
function nowHHMM() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

// Próxima dose: a primeira pendente a partir de agora; se não houver, a primeira pendente do dia
function findNext(sorted) {
  const pending = sorted.filter((m) => !m.given);
  const now = nowHHMM();
  return pending.find((m) => m.time >= now) || pending[0] || null;
}

function render() {
  const sorted = [...meds].sort((a, b) => a.time.localeCompare(b.time));
  const next = findNext(sorted);
  const now = nowHHMM();

  // Resumo
  document.getElementById('next-time').textContent = next ? next.time : '--:--';
  document.getElementById('next-name').textContent = next
    ? `${next.name}${next.dose ? ' · ' + next.dose : ''}`
    : 'Nenhuma pendente';
  const given = meds.filter((m) => m.given).length;
  document.getElementById('progress-text').textContent = `${given} de ${meds.length} doses dadas`;
  document.getElementById('progress-bar').style.width = meds.length ? (given / meds.length) * 100 + '%' : '0';

  // Lista (com busca)
  const visible = sorted.filter((m) => m.name.toLowerCase().includes(query));
  document.getElementById('list').innerHTML = visible.length
    ? visible.map((m) => {
        const classes = [
          m.given ? 'done' : '',
          next && m.id === next.id ? 'next-item' : '',
          !m.given && m.time < now ? 'late' : '',
        ].join(' ');
        const status = !m.given && m.time < now ? ' · atrasada' : (next && m.id === next.id ? ' · próxima' : '');
        return `
          <li class="${classes}">
            <time>${escapeHtml(m.time)}</time>
            <div><span class="name">${escapeHtml(m.name)}</span>
              <small>${escapeHtml(m.dose || '—')}${status}</small></div>
            <button class="toggle" data-toggle="${m.id}">${m.given ? 'Desfazer' : 'Dada'}</button>
            <button class="remove" data-remove="${m.id}" aria-label="Remover ${escapeHtml(m.name)}">×</button>
          </li>`;
      }).join('')
    : '<li class="empty">Nenhum medicamento encontrado.</li>';
}

document.getElementById('list').addEventListener('click', (e) => {
  const toggle = e.target.closest('[data-toggle]');
  const remove = e.target.closest('[data-remove]');
  if (toggle) {
    const med = meds.find((m) => m.id === Number(toggle.dataset.toggle));
    med.given = !med.given;
  } else if (remove) {
    meds = meds.filter((m) => m.id !== Number(remove.dataset.remove));
  } else {
    return;
  }
  save();
  render();
});

document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name');
  const dose = document.getElementById('dose');
  meds.push({
    id: Date.now(),
    name: name.value.trim(),
    dose: dose.value.trim(),
    time: document.getElementById('time').value,
    given: false,
  });
  name.value = '';
  dose.value = '';
  save();
  render();
  name.focus();
});

document.getElementById('search').addEventListener('input', (e) => {
  query = e.target.value.trim().toLowerCase();
  render();
});

document.getElementById('new-day').addEventListener('click', () => {
  meds.forEach((m) => { m.given = false; });
  save();
  render();
});

document.getElementById('reset').addEventListener('click', () => {
  meds = structuredClone(SAMPLE);
  save();
  render();
});

render();
// Atualiza destaques (próxima / atrasada) a cada minuto
setInterval(render, 60000);
