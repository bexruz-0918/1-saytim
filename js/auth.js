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
});