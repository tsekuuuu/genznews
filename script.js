const form = document.getElementById('pollForm');
const pollList = document.getElementById('pollList');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const poll = { question: document.getElementById('question').value };
  await fetch('http://localhost:3000/api/polls', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(poll)
  });
  loadPolls();
  form.reset();
});

async function loadPolls() {
  const res = await fetch('http://localhost:3000/api/polls');
  const polls = await res.json();
  pollList.innerHTML = polls.map(p => `
    <div class="poll">
      <strong>${p.question}</strong><br>
      <button onclick="vote(${p.id}, 'yes')">Тийм (${p.yes})</button>
      <button onclick="vote(${p.id}, 'no')">Үгүй (${p.no})</button>
    </div>
  `).join('');
}

async function vote(id, vote) {
  await fetch(`http://localhost:3000/api/polls/${id}/vote`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ vote })
  });
  loadPolls();
}

loadPolls();
