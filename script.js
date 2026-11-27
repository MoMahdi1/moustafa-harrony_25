const projects = [
  { title: "Four Cylinder Engine", area: "3D CAD Model & Assembly", tools: ["SOLIDWORKS"],
    desc: "A detailed 3D CAD model and assembly of a four-cylinder internal combustion engine.",
    points: ["Multi-part mechanical assembly", "Detailed part modeling and assembly mates", "Parametric design and mechanical interfaces", "Exploded view and assembly visualization", "Motion Study to demonstrate the engine mechanism"],
    imgs: [["images/engine-1.jpg", "Four-cylinder engine pistons and crankshaft, front view"], ["images/engine-2.jpg", "Four-cylinder engine pistons, connecting rods and crankshaft, isometric view"]] },
  { title: "Universal Joint", area: "3D CAD Model & Assembly", tools: ["SOLIDWORKS"],
    desc: "A detailed 3D CAD model and assembly of a Universal Joint mechanism.",
    points: ["Detailed part modeling and mechanical assembly", "Assembly mates and component positioning", "Parametric design and mechanical interfaces", "Exploded view for assembly visualization", "Motion Study to demonstrate rotational movement"],
    imgs: [["images/ujoint-1.jpg", "Universal joint assembly with red yokes and shafts, close view"], ["images/ujoint-2.jpg", "Universal joint assembly, angled view"]] },
  { title: "Gearbox", area: "3D CAD Model & Mechanical Assembly", tools: ["SOLIDWORKS"],
    desc: "A detailed 3D CAD model and mechanical assembly of a gearbox.",
    points: ["Detailed gear and component modeling", "Multi-part mechanical assembly", "Assembly mates and component positioning", "Parametric design and mechanical interfaces", "Exploded view for assembly visualization", "Motion Study to demonstrate gear rotation and motion"],
    imgs: [["images/gearbox-1.jpg", "Gearbox assembly, top view"], ["images/gearbox-2.jpg", "Gearbox assembly, isometric view"]] },
  { title: "Electrical Enclosure", area: "Sheet Metal Design", tools: ["SOLIDWORKS"],
    desc: "A sheet metal electrical enclosure designed and developed in SOLIDWORKS.",
    points: ["Sheet Metal part design", "Base Flange and Edge Flanges", "Bend and corner features", "Mounting holes and enclosure details", "Flat Pattern development", "Parametric design for manufacturing"],
    imgs: [["images/enclosure-1.jpg", "Sheet metal electrical enclosure with open door, louvers and fan cutout"], ["images/enclosure-2.jpg", "Electrical enclosure with door open, interior view"], ["images/enclosure-3.png", "Electrical enclosure front view"]] },
  { title: "Sheet Metal Switch Box", area: "Sheet Metal Design | 3D Modeling", tools: ["SOLIDWORKS"],
    desc: "A sheet metal switch box designed with a focus on practical manufacturing and accurate sheet metal design.",
    points: ["Base Flange and Edge Flanges", "Bends, cutouts and holes", "Mirrored features"],
    imgs: [["images/switch-box-1.jpg", "Sheet metal switch box with slotted vent and circular vent pattern"], ["images/switch-box-2.jpg", "Flat pattern layout of the sheet metal switch box"]] },
  { title: "Drone Mechanical Design", area: "Mechanical Modeling", tools: [],
    desc: "3D mechanical modeling and multi-component assembly.", points: [], imgs: [] }
];

const grid = document.getElementById("grid");
grid.innerHTML = projects.map((p, i) => `
  <article class="card proj reveal">
    ${p.imgs.length ? `<div class="gal n${p.imgs.length}">${p.imgs.map(([s, a], j) =>
      `<button class="thumb" data-s="${s}" data-a="${a}" aria-label="Enlarge image ${j + 1} of ${p.title}"><img src="${s}" alt="${a}" loading="lazy"></button>`).join("")}</div>` : ""}
    <div class="body">
      <span class="tag">${p.area}</span>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      ${p.points.length ? `<ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>` : ""}
      ${p.tools.length ? `<p class="chips">${p.tools.map(t => `<span>${t}</span>`).join("")}</p>` : ""}
    </div>
  </article>`).join("");

// mobile menu
const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", menu.classList.toggle("open")));
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

// lightbox
const lb = document.getElementById("lb"), lbImg = lb.querySelector("img");
const closeLb = () => { lb.hidden = true; };
grid.addEventListener("click", e => {
  const b = e.target.closest(".thumb"); if (!b) return;
  lbImg.src = b.dataset.s; lbImg.alt = b.dataset.a; lb.hidden = false; lb.querySelector(".lb-x").focus();
});
lb.addEventListener("click", e => { if (e.target !== lbImg) closeLb(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
document.getElementById("yr").textContent = new Date().getFullYear();
