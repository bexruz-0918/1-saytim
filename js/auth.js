// Admin sahifalariga faqat admin kiradi
const me = JSON.parse(localStorage.getItem("currentUser") || "null");
const inAdmin = location.pathname.includes("/admin/");
if (inAdmin && me?.role !== "admin") location.replace("../login.html");

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("header nav");
  if (!nav || !me) return;
  const base = inAdmin ? "../" : "";
  nav.querySelector('a[href="login.html"]')?.remove();
  const link = (href, text) => {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    nav.append(a);
    return a;
  };
  if (me.role === "admin") link(base + "admin/dashboard.html", "Admin panel");
  else link(base + "profile.html", "Profil");
  link("#", "Chiqish").onclick = event => {
    event.preventDefault();
    localStorage.removeItem("currentUser");
    location.href = base + "index.html";
  };
});// Parolni ko'rsatish / yashirish
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('input[type="password"]').forEach(input => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = "👁 Parolni ko'rsatish";
    btn.onclick = () => {
      const yashirin = input.type === "password";
      input.type = yashirin ? "text" : "password";
      btn.textContent = yashirin ? "🙈 Parolni yashirish" : "👁 Parolni ko'rsatish";
    };
    input.after(btn);
  });
});