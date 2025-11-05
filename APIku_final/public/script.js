// Otomatis deteksi API URL (Render atau Lokal)
const API_URL = window.location.hostname.includes('localhost')
  ? 'http://localhost:8080/api/data'
  : '/api/data';

async function muatData() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    const list = document.getElementById('dataList');
    list.innerHTML = data.map(item => `<li>${item.text}</li>`).join('') || '<li>Belum ada data.</li>';
  } catch (err) {
    console.error('Gagal memuat data:', err);
  }
}

async function kirimData() {
  const input = document.getElementById('inputData');
  const text = input.value.trim();
  if (!text) return alert('Isi data dulu!');

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    input.value = '';
    muatData();
  } catch (err) {
    alert('Gagal mengirim data');
    console.error(err);
  }
}

muatData();
