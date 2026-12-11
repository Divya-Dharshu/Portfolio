/* ===== 1. Kolam dot lattice in the hero (draws once on page load) ===== */
(function drawKolam() {
  const svg = document.getElementById("kolam");
  if (!svg) return;
  const NS = "http://www.w3.org/2000/svg";

  const rows = [1, 2, 3, 4, 5, 4, 3, 2, 1]; // diamond of dots
  const spacing = 64; // horizontal gap between dots in a row
  const rowH = 44;    // vertical gap between rows
  const cx = 200;
  const y0 = 24;

  // Build dot coordinates
  const dots = rows.map((n, r) =>
    Array.from({ length: n }, (_, k) => ({
      x: cx + (k - (n - 1) / 2) * spacing,
      y: y0 + r * rowH,
      r, k,
    }))
  );

  // Lines first (so dots sit on top)
  for (let r = 0; r < rows.length - 1; r++) {
    for (const a of dots[r]) {
      for (const b of dots[r + 1]) {
        if (Math.abs(Math.abs(a.x - b.x) - spacing / 2) > 0.5) continue;
        const len = Math.hypot(b.x - a.x, b.y - a.y);
        const line = document.createElementNS(NS, "line");
        line.setAttribute("x1", a.x); line.setAttribute("y1", a.y);
        line.setAttribute("x2", b.x); line.setAttribute("y2", b.y);
        if ((a.r * 3 + a.k + b.k) % 5 === 0) line.setAttribute("class", "hot");
        line.style.setProperty("--len", len.toFixed(1));
        line.style.setProperty("--d", (0.15 + r * 0.14).toFixed(2) + "s");
        svg.appendChild(line);
      }
    }
  }

  // Dots
  dots.flat().forEach((d) => {
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("cx", d.x); c.setAttribute("cy", d.y); c.setAttribute("r", 5);
    if (d.r === 4 && d.k === 2) c.setAttribute("class", "gold"); // centre dot
    c.style.setProperty("--d", (d.r * 0.14).toFixed(2) + "s");
    svg.appendChild(c);
  });
})();

/* ===== 2. Highlight the current section in the nav ===== */
(function navHighlight() {
  const links = [...document.querySelectorAll(".nav a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
          );
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((s) => io.observe(s));
})();

/* ===== 3. Contact form: opens the visitor's email app, no server needed ===== */
(function contactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const note = document.getElementById("form-note");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const message = form.elements["message"].value.trim();

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      note.textContent = "Please enter your name, a valid email and a message.";
      return;
    }
    note.textContent = "";

    const subject = encodeURIComponent("Portfolio enquiry from " + name);
    const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    window.location.href =
      "mailto:divyarajkumar2325@gmail.com?subject=" + subject + "&body=" + body;
    note.textContent = "Your email app should open with the message ready to send.";
  });
})();

/* ===== 4. Footer year ===== */
document.getElementById("year").textContent = new Date().getFullYear();
