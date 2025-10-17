document.getElementById("searchBtn").addEventListener("click", async () => {
  const medicine = document.getElementById("medicineInput").value.toLowerCase();
  if (!medicine) {
    Swal.fire("Oops!", "Please enter a medicine name", "warning");
    return;
  }

  const res = await axios.get("data/mock_search.json");
  const results = res.data.filter(item => item.medicine.toLowerCase().includes(medicine));

  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";
  results.forEach(r => {
    const card = document.createElement("div");
    card.className = "p-3 m-2 bg-white rounded shadow";
    card.innerHTML = `<b>${r.pharmacy}</b><br>${r.medicine} - ${r.availability}<br>Price: ${r.price}`;
    resultsDiv.appendChild(card);
  });

  // Map
  const map = L.map("map").setView([12.9716, 77.5946], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap",
  }).addTo(map);

  results.forEach(r => {
    const marker = L.marker([r.lat, r.lng]).addTo(map);
    marker.bindPopup(`<b>${r.pharmacy}</b><br>${r.medicine} - ${r.availability}`);
  });
});
document.getElementById('searchBtn').addEventListener('click', () => {
  axios.get('./data/mock_search.json')
    .then(res => showResults(res.data))
    .catch(err => console.error(err));
});
function showResults(data) {
  const medicine = document.getElementById('medicineInput').value.toLowerCase();
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';
  data.forEach(p => {
    const badge = p.stock > 2 ? 'bg-green-200 text-green-800' : 
                  p.stock > 0 ? 'bg-yellow-200 text-yellow-800' : 
                  'bg-red-200 text-red-800';
    results.innerHTML += `
      <div class="border rounded p-3 mb-2 shadow-sm">
        <h3 class="font-bold">${p.name}</h3>
        <p>${p.distance} km • ₹${p.price}</p>
        <span class="${badge} px-2 py-1 rounded">${p.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
        <p class="text-xs text-gray-600 mt-1">Last reported by ${p.reporter}</p>
        <button class="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
                onclick="showPharmacy(${p.lat},${p.lng},'${p.name}')">View on Map</button>
      </div>`;
  });
}
let map = L.map('map').setView([12.9716, 77.5946], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);

function showPharmacy(lat, lng, name) {
  L.marker([lat, lng]).addTo(map).bindPopup(`<b>${name}</b><br><a href="https://www.google.com/maps?q=${lat},${lng}" target="_blank">Navigate</a>`).openPopup();
  map.setView([lat, lng], 15);
}
function showPharmacy(lat, lng, name) {
  Swal.fire({
    title: name,
    html: `<a href="https://www.google.com/maps?q=${lat},${lng}" target="_blank">📍 Navigate on Maps</a>`,
    confirmButtonText: 'Close'
  });
}
