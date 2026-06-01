// delete.js - loads campgrounds from localStorage and deletes one-by-one

// Use the same key name across your app
const STORAGE_KEY = "campgrounds";

// Helper: ensure default campgrounds exist (safe to call multiple times)
function ensureDefaultCampgrounds() {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (!existing || !Array.isArray(existing) || existing.length === 0) {
    const defaults = [
      { name:"Sea View point",location:"Almora,uttarkhand",price:20,image:"https://tse1.mm.bing.net/th/id/OIP.W51AfGCX1kwrmS3wpK1NSQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"},  
      { name: "Sahara Desert Camp", location: "Morocco", price: 120, image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" },
      { name: "Yosemite Forest Retreat", location: "California, USA", price: 90, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
      { name: "Swiss Alps Basecamp", location: "Switzerland", price: 160, image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" }
      
      ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
  }
}

// Load and render campgrounds
function loadCampgrounds() {
  const list = document.getElementById("campList");
  if (!list) return;

  const camps = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  if (!Array.isArray(camps) || camps.length === 0) {
    list.innerHTML = `<div class="empty"><h3>No Campgrounds Found</h3><p>Add some from Add Campground page.</p></div>`;
    return;
  }

  list.innerHTML = ""; // clear

  camps.forEach((camp, idx) => {
    const card = document.createElement("div");
    card.className = "camp-card";

    card.innerHTML = `
      <img src="${camp.image || ''}" alt="${escapeHtml(camp.name)}" />
      <h3>${escapeHtml(camp.name)}</h3>
      <div class="camp-meta">
        <div><strong>Location:</strong> ${escapeHtml(camp.location)}</div>
        <div><strong>Price:</strong> $${camp.price}</div>
      </div>
      <button class="delete-btn" data-index="${idx}">Delete</button>
    `;

    list.appendChild(card);
  });

  // attach click handlers (delegated)
  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = parseInt(e.currentTarget.getAttribute("data-index"), 10);
      deleteCampground(index);
    });
  });
}

// Delete one campground by index
function deleteCampground(index) {
  const camps = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (!Array.isArray(camps) || !camps[index]) {
    alert("Campground not found.");
    return;
  }

  const confirmDelete = confirm(`Delete "${camps[index].name}"?`);
  if (!confirmDelete) return;

  camps.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(camps));
  loadCampgrounds();
}

// Small HTML escaping to avoid injected markup if names contain < >
function escapeHtml(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// On DOM ready ensure defaults and render
document.addEventListener("DOMContentLoaded", () => {
  ensureDefaultCampgrounds();
  loadCampgrounds();

  // Optional: show logout link if you use a logged-in flag
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    const logged = localStorage.getItem("loggedIn") === "true";
    logoutBtn.style.display = logged ? "inline-block" : "none";
    logoutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.setItem("loggedIn", "false");
      location.reload();
    });
  }
});
