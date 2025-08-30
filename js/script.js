// Greet the user
greet();
function greet() {
  let username = "";
  while (!username || username.trim() === "") {
    username = prompt("Please enter your name:");
    if (!username || username.trim() === "") {
      alert("Username wajib diisi sebelum masuk ke website!");
    }
  }
  document.getElementById('username').innerText = username;
}

// Show current time
function updateTime() {
  const now = new Date();
  document.getElementById("currentTime").textContent = now.toString();
}
setInterval(updateTime, 1000);

// Toggle hamburger menu
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", () => {
  if (navMenu.style.display === "flex") {
    navMenu.style.display = "none";
  } else {
    navMenu.style.display = "flex";
  }
});

// Modal Popup
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Handle form submission
document.getElementById("messageForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value.trim();
  const genderInput = document.querySelector("input[name='gender']:checked");
  const message = document.getElementById("messageText").value.trim();

  if (!name || !dob || !genderInput || !message) {
    modalText.textContent = "❌ Semua field harus diisi!";
    modal.style.display = "block";
    return;
  }

  const gender = genderInput.value;

  // Update result box
  document.getElementById("resName").textContent = name;
  document.getElementById("resDob").textContent = dob;
  document.getElementById("resGender").textContent = gender;
  document.getElementById("resMessage").textContent = message;

  // Show success popup
  modalText.textContent = "✅ Pesan berhasil dikirim!";
  modal.style.display = "block";

  // Reset form
  document.getElementById("messageForm").reset();
});