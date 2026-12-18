// Activity data: titles, tags and file paths for all 13 activities
const activities = [
  { title: "Basic HTML Structure", tag: "HTML", path: "activity1.html", text: "The structure of a basic HTML page." },
  { title: "Ordered & Unordered Lists", tag: "HTML", path: "activity2.html", text: "Numbered and bulleted lists." },
  { title: "Image Table Gallery", tag: "HTML", path: "activity3.html", text: "Images arranged in a table." },
  { title: "Multi-Page Website with iFrame", tag: "HTML", path: "activity4/index.html", text: "A small site whose pages load inside a frame." },
  { title: "JavaScript Alert", tag: "JavaScript", path: "activity5.html", text: "Showing messages with alert()." },
  { title: "JavaScript Prompt", tag: "JavaScript", path: "activity6.html", text: "Asking the user for input with prompt()." },
  { title: "JavaScript Arithmetic Operations", tag: "JavaScript", path: "activity7/activity7.html", text: "Calculations with JavaScript operators." },
  { title: "JavaScript Loops", tag: "JavaScript", path: "activity8/Activity8.html", text: "Repeating tasks with loops." },
  { title: "Random Number Generator", tag: "JavaScript", path: "activity9/activity9.html", text: "Generating random numbers." },
  { title: "DOM Mouse Events", tag: "DOM Manipulation", path: "activity10/activity10.html", text: "Reacting to mouse events on the page." },
  { title: "Array Random Name Picker", tag: "JavaScript", path: "activity11/activity11.html", text: "Picking a random name from an array." },
  { title: "API User Directory", tag: "API Integration", path: "Activity12/index.html", text: "Loading and displaying a list of users from an API." },
  { title: "Interactive Location Map", tag: "Maps", path: "activity13/index.html", text: "An interactive Leaflet map with location markers." }
];

function renderActivities(container, items) {
  if (!container) return;
  container.innerHTML = items.map(({ item, number }) => `
    <a class="card" href="activities/${item.path}" target="_blank" rel="noopener noreferrer">
      <span class="num">Activity ${number}</span>
      <h3>${item.title}</h3>
      <span class="tag">${item.tag}</span>
      <p>${item.text}</p>
      <span class="view">View Activity</span>
    </a>`).join("");
}
const numbered = activities.map((item, i) => ({ item, number: i + 1 }));
renderActivities(document.getElementById("activity-list"), numbered);
renderActivities(document.getElementById("featured"), [numbered[10], numbered[11], numbered[12]]);

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

// Gentle entrance for sections
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); }
}), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Contact page map
if (document.getElementById("map") && window.L) {
  const places = [
    ["My home", 8.422825361239651, 124.81161757268391],
    ["Northern Bukidnon State College", 8.3601644, 124.8683384],
    ["Jollibee Manolo Fortich", 8.3674375, 124.8654375],
    ["Our Lady of Immaculate Conception Parish Church", 8.368594, 124.865791],
    ["Police Station", 8.3694819, 124.8680697],
    ["Fire Station", 8.3693235, 124.8678446],
    ["Manolo Fortich National High School", 8.369021, 124.862737],
    ["Municipal Hall", 8.371743, 124.85644],
    ["Del Monte Pineapple Monument", 8.330406, 124.814273],
    ["Kilay Camp Site", 8.417328, 124.897954]
  ];
  const map = L.map("map");
  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    subdomains: "abcd",
    attribution: "© OpenStreetMap contributors © CARTO"
  }).addTo(map);
  places.forEach(([name, lat, lng]) => L.marker([lat, lng]).addTo(map).bindPopup(name));
  map.fitBounds(places.map(p => [p[1], p[2]]), { padding: [30, 30] });
}
