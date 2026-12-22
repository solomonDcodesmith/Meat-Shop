
console.log("Farm Fresh Meat Shop initialized!");
// SUPABASE CONNECTION

const SUPABASE_URL = "YOUR_PROJECT_URL";
const SUPABASE_KEY = "YOUR_PUBLISHABLE_KEY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("Supabase connected!");
// Mobile menu: open and close the navigation
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

// Show a placeholder until the real photo is added
const cut = document.getElementById("cut");
const photo = cut.querySelector("img");
const showPlaceholder = () => cut.classList.add("empty");

photo.addEventListener("error", showPlaceholder);
if (photo.complete && photo.naturalWidth === 0) showPlaceholder();
