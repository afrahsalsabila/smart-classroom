let currentUser = "User";

function updateUI(name) {
  let initial = name.charAt(0).toUpperCase();
  document.getElementById("sideAvatar").innerText = initial;
  document.getElementById("topAvatar").innerText = initial;
  document.getElementById("profilAvatar").innerText = initial;
  document.getElementById("sideName").innerText = name;
  document.getElementById("topName").innerText = name;
  document.getElementById("welcomeName").innerText = name;
  document.getElementById("profileName").value = name;
  document.getElementById("profileEmail").value = name.toLowerCase() + "@student.ac.id";
}

function login() {
  let name = prompt("Masukkan nama kamu:");
  if (name && name.trim() !== "") {
    currentUser = name.trim();
    updateUI(currentUser);
  } else {
    alert("Nama tidak boleh kosong!");
    login();
  }
}

function logout() {
  currentUser = "User";
  updateUI(currentUser);
}

function saveProfile() {
  let newName = document.getElementById("profileName").value;
  if (newName && newName.trim() !== "") {
    currentUser = newName.trim();
    updateUI(currentUser);
    alert("Profil berhasil disimpan!");
  }
}

function absen() {
  alert("Presensi berhasil! Anda terdaftar hadir hari ini.");
}

function showAlert(message) {
  alert(message);
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
}

// Navigasi
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", function () {
    let page = this.getAttribute("data-page");
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    this.classList.add("active");
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    document.getElementById(page).classList.add("active");

    // Tutup sidebar di mobile
    if (window.innerWidth <= 900) {
      document.getElementById("sidebar").classList.remove("open");
    }
  });
});

// Jalankan login pertama kali
window.onload = function () {
  login();
};
