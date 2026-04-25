// script.js — JavaScript for Task 1

// Button 1: Hero greeting
function showAlert() {
  alert("👋 Hello! Welcome to my first webpage!");
}

// Button 2: Contact section
function showGreeting() {
  const messages = [
    "Thanks for visiting! Let's build something great! 🚀",
  
  ];
  const random = messages[Math.floor(Math.random() * messages.length)];
  alert(random);
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.style.color = "";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "#a78bfa";
    }
  });
});