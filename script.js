const PHONE = "233537980955";
const services = {
  "Web Development": "Fast websites that work well on phones and computers.",
  "Graphic Design & Branding": "Logos, flyers and a consistent look for your brand.",
  "Software Development": "Custom systems built around how you work.",
  "Cybersecurity Services": "Help protecting your accounts, data and systems.",
  "Digital Marketing": "Reach more customers online and on social media.",
  "IT Support & Consultancy": "Practical help and advice with your technology.",
  "Artificial Intelligence (AI) Solutions": "Smart tools that automate routine work.",
  "Mobile App Development": "Apps for your customers and your team.",
  "Digital Business Solutions": "Online tools to help run and grow your business.",
  "Technology Innovation": "Turning a new idea into a working product."
};
const $ = id => document.getElementById(id);

// Build the service list and the form options
for (const [name, text] of Object.entries(services)) {
  const d = document.createElement("details");
  d.innerHTML = `<summary>${name}</summary><p>${text}</p><a href="#contact">Ask about this service</a>`;
  d.querySelector("a").onclick = () => $("service").value = name;
  $("list").append(d);
  $("service").add(new Option(name, name));
}

// Send the form to WhatsApp
$("form").addEventListener("submit", e => {
  e.preventDefault();
  const text = `Hello Jodeka Digital, my name is ${$("name").value}.\nService: ${$("service").value}\n${$("msg").value}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, "_blank");
});

// Mobile menu
const nav = $("nav"), menu = $("menu");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); };

// Highlight the current section in the menu
const links = [...nav.querySelectorAll("a")];
const watcher = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + en.target.id));
}), { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section").forEach(s => watcher.observe(s));

$("year").textContent = new Date().getFullYear();

// Interactive network background that follows the pointer
const c = $("net"), x = c.getContext("2d");
let dots = [], mouse = { x: -999, y: -999 };
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function size() {
  c.width = c.offsetWidth; c.height = c.offsetHeight;
  dots = Array.from({ length: Math.min(70, c.width / 14) }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vx: Math.random() * .4 - .2, vy: Math.random() * .4 - .2
  }));
}
function draw() {
  x.clearRect(0, 0, c.width, c.height);
  dots.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > c.width) p.vx *= -1;
    if (p.y < 0 || p.y > c.height) p.vy *= -1;
    x.fillStyle = "#10d5ff"; x.fillRect(p.x, p.y, 2, 2);
    [...dots.slice(i + 1), mouse].forEach(q => {
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 110) {
        x.strokeStyle = `rgba(10,124,255,${1 - d / 110})`;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
      }
    });
  });
  if (!still) requestAnimationFrame(draw);
}
c.parentElement.addEventListener("pointermove", e => {
  const r = c.getBoundingClientRect();
  mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
});
addEventListener("resize", () => { size(); if (still) draw(); });
size(); draw();
