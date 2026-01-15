const api = 'http://localhost:4000';

async function search() {
  const start = document.getElementById('start').value;
  const end = document.getElementById('end').value;

  const res = await fetch(`${api}/available-slots?start=${start}&end=${end}`);
  const data = await res.json();

  const list = document.getElementById('slots');
  list.innerHTML = '';

  data.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s.slotNumber;
    li.onclick = () => reserve(s._id, start, end);
    list.appendChild(li);
  });
}

async function reserve(slotId, start, end) {
  const vehicleNumber = prompt('Enter vehicle number');

  const res = await fetch(`${api}/reserve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ slotId, vehicleNumber, startTime: start, endTime: end })
  });

  const data = await res.json();
  alert(data.error || 'Slot Reserved');
}
