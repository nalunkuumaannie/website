"use strict";
// Catalogue data. IDs match the crops table in database.sql.
const CROPS = [
  {id:"maize",name:"Maize",category:"Grain",image:"assets/maize.jpg",alt:"Illustration of maize plants with yellow ears",
   trait:"Insect resistance (Bt) and herbicide tolerance",
   uses:"Animal feed, corn starch, corn syrup, cornmeal",
   details:"Bt maize produces a protein that protects the plant from certain caterpillar pests such as corn borers. Some varieties also tolerate specific herbicides."},
  {id:"soybean",name:"Soybean",category:"Oilseed",image:"assets/soybean.jpg",alt:"Illustration of soybean plants with pods",
   trait:"Herbicide tolerance",
   uses:"Cooking oil, animal feed meal, soy protein",
   details:"Herbicide-tolerant soybean lets farmers control weeds with specific herbicides without harming the crop. Oil is pressed from the beans and the remaining meal is used as feed."},
  {id:"canola",name:"Canola",category:"Oilseed",image:"assets/canola.jpg",alt:"Illustration of a yellow canola field",
   trait:"Herbicide tolerance",
   uses:"Cooking oil, margarine, animal feed meal",
   details:"Herbicide-tolerant canola varieties help manage weeds in the field. The seed is crushed for oil and the meal is used for animal feed."},
  {id:"papaya",name:"Papaya",category:"Fruit",image:"assets/papaya.jpg",alt:"Illustration of a papaya tree with ripe fruit",
   trait:"Virus resistance (papaya ringspot virus)",
   uses:"Fresh fruit",
   details:"Rainbow papaya was developed to resist papaya ringspot virus, which had devastated papaya orchards in Hawaii."}
];

const state = {category:"all", query:""};
const $ = (id) => document.getElementById(id);

function matches(crop) {
  const inCategory = state.category === "all" || crop.category === state.category;
  const text = [crop.name, crop.trait, crop.uses, crop.details].join(" ").toLowerCase();
  return inCategory && text.includes(state.query.toLowerCase().trim());
}

function cardHTML(c) {
  return `<article class="card">
    <img class="card-img" src="${c.image}" alt="${c.alt}" loading="lazy" onerror="this.removeAttribute('src')">
    <div class="card-body">
      <span class="tag">${c.category}</span>
      <h3>${c.name}</h3>
      <dl><div><dt>Trait</dt><dd>${c.trait}</dd></div><div><dt>Uses</dt><dd>${c.uses}</dd></div></dl>
      <details><summary>Crop details</summary><p>${c.details}</p></details>
      <a class="ask" href="#enquiry" data-crop="${c.id}">Ask about ${c.name.toLowerCase()}</a>
    </div></article>`;
}

// Draws only the crops that match the current search and category.
function renderCatalogue() {
  const shown = CROPS.filter(matches);
  $("cards").innerHTML = shown.map(cardHTML).join("");
  $("empty").hidden = shown.length > 0;
  $("count").textContent = shown.length + (shown.length === 1 ? " crop shown" : " crops shown");
}

function fillCropSelect() {
  $("crop").innerHTML = '<option value="">Select a crop</option>' +
    CROPS.map(c => `<option value="${c.id}">${c.name}</option>`).join("");
}

function setStatus(text, type) {
  const s = $("form-status");
  s.textContent = text;
  s.className = "status " + (type || "");
}

// Sends the form to api.php as form data. api.php answers with JSON:
// {"reference":"FG-12"} on success, or {"message":"..."} on failure.
async function submitEnquiry(event) {
  event.preventDefault();
  const form = event.target;
  if (!form.reportValidity()) return;          // browser blocks invalid input first
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Sending…", "");
  try {
    const res = await fetch("api.php", {method: "POST", body: new FormData(form)});
    let data = {};
    try { data = await res.json(); } catch (e) { /* not JSON, handled below */ }
    if (res.ok && data.reference) {
      setStatus("Enquiry saved. Your reference is " + data.reference + ".", "ok");
      form.reset();                            // clear only after a successful save
    } else {
      // keep what the visitor typed so they can correct it and retry
      setStatus(data.message || "The enquiry could not be saved. Open the site through localhost so PHP can run.", "err");
    }
  } catch (e) {
    setStatus("Could not reach the server. Check that the server and MySQL are running, then try again.", "err");
  } finally {
    button.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  fillCropSelect();
  renderCatalogue();

  document.querySelectorAll(".filters button").forEach(btn => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.category;
      document.querySelectorAll(".filters button").forEach(b =>
        b.setAttribute("aria-pressed", String(b === btn)));
      renderCatalogue();
    });
  });

  $("search").addEventListener("input", e => { state.query = e.target.value; renderCatalogue(); });

  $("cards").addEventListener("click", e => {
    const link = e.target.closest("[data-crop]");
    if (link) { $("crop").value = link.dataset.crop; setTimeout(() => $("username").focus(), 400); }
  });

  $("enquiry-form").addEventListener("submit", submitEnquiry);
});
