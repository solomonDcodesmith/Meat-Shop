
console.log("Farm Fresh Meat Shop initialized!");
// SUPABASE CONNECTION

const SUPABASE_URL = "https://guajqhwhopvtxtdxlvwu.supabase.co";
const SUPABASE_KEY = "sb_publishable_S8tRzfQQ3-gB7kqyj8IK9A_P5iz1IF-";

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
// TEST SUPABASE CONNECTION

async function testSupabaseConnection() {
    const { data, error } = await supabaseClient
        .from("Products")
        .select("*")
        .limit(5);

    if (error) {
        console.error("Supabase error:", error.message);
        return;
    }

    console.log("Supabase connected successfully!");
    console.log("Products from database:", data);
}

testSupabaseConnection();
// PRODUCT CARDS
// If your Supabase column names are different, change them here
const COLUMNS = {
  name: "name",
  pricePerKg: "price_per_kg",
  pricePerUnit: "price_per_unit",
  image: "image_url",
  available: "is_available"
};
const productGrid = document.getElementById("product-grid");

function createProductCard(product) {
  const imgUrl = product[COLUMNS.image];
  const inStock = product[COLUMNS.available] !== false;

  const card = document.createElement("article");
  card.className = "product-card" + (inStock ? "" : " sold-out");

  const img = document.createElement("img");
  img.alt = product[COLUMNS.name];
  img.loading = "lazy";
  if (imgUrl) {
    img.src = imgUrl;
  } else {
    img.alt = "";
    img.classList.add("no-image");   // grey block until a photo is added
  }

  const info = document.createElement("div");
  info.className = "product-info";

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product[COLUMNS.name];

  // Per kg price if there is one, otherwise the per piece price
  const perKg = product[COLUMNS.pricePerKg];
  const perUnit = product[COLUMNS.pricePerUnit];
  const hasKgPrice = perKg !== null && perKg !== undefined;
  const amount = hasKgPrice ? perKg : perUnit;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = "₹" + Number(amount).toLocaleString("en-IN");
  const unit = document.createElement("small");
  unit.textContent = hasKgPrice ? " / kg" : " / piece";
  price.appendChild(unit);

  const button = document.createElement("button");
  button.className = "button";
  button.textContent = inStock ? "Add to order" : "Sold out";
  button.disabled = !inStock;

  info.append(name, price, button);
  card.append(img, info);
  return card;
}

async function loadProducts() {
  const { data, error } = await supabaseClient.from("Products").select("*");

  if (error) {
    productGrid.innerHTML = '<p class="status">Could not load products. Please try again.</p>';
    console.error("Supabase error:", error.message);
    return;
  }

  productGrid.innerHTML = "";
  data.forEach(product => productGrid.appendChild(createProductCard(product)));
}

loadProducts();