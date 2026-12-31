// 1) Mobile menu
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

// 2) Dark mode, saved in localStorage
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
document.getElementById("themeBtn").addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 3) Menu search and filter (menu page only)
const search = document.getElementById("search");
if (search) {
  const buttons = document.querySelectorAll(".filter");
  let type = "all";
  function update() {
    const text = search.value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll(".item").forEach((item) => {
      const matchType = type === "all" || item.dataset.type === type;
      const matchText = item.querySelector("h2").textContent.toLowerCase().includes(text);
      item.hidden = !(matchType && matchText);
      if (!item.hidden) count++;
    });
    document.getElementById("empty").hidden = count > 0;
  }
  search.addEventListener("input", update);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      type = button.dataset.filter;
      buttons.forEach((b) => b.classList.toggle("selected", b === button));
      update();
    });
  });
}

// 4) Form validation (reserve page only)
const form = document.getElementById("form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    // Shows the message under the field if the test fails
    function check(id, test, message) {
      const input = document.getElementById(id);
      const ok = test(input.value.trim());
      input.nextElementSibling.textContent = ok ? "" : message;
      if (!ok) valid = false;
    }
    const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
    check("name", (v) => v.length >= 3, "Enter at least 3 characters.");
    check("email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email.");
    check("date", (v) => v >= today, "Choose today or a later date.");
    check("guests", (v) => Number.isInteger(Number(v)) && v >= 1 && v <= 8, "Enter a number from 1 to 8.");

    document.getElementById("success").textContent = valid ? "Thank you! Your request passed all checks (demo only, nothing is sent)." : "";
    if (valid) form.reset();
  });
}
