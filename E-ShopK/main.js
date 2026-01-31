import { getProducts, addProduct, getCustomers, getSuppliers } from "./api/api.js";

// Funktion för menyval
function showSection(section) {
  document.querySelectorAll("main section").forEach(sec => sec.style.display = "none");
  document.getElementById(`${section}-section`).style.display = "block";

  if (section === "products") displayProducts();
  if (section === "customers") displayCustomers();
  if (section === "suppliers") displaySuppliers();
}

// Funktion för produkterna
async function displayProducts() {
  const productsList = document.getElementById("products-list");
  productsList.innerHTML = "";

  try {
    const products = await getProducts();
    if (products.length === 0) {
      productsList.textContent = "Inga produkter tillgängliga.";
      return;
    }

    products.forEach(product => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${product.name}</span> - <span>${product.price} kr</span>`;
      productsList.appendChild(li);
    });
  } catch (error) {
    console.error("Fel vid hämtning av produkter:", error);
    productsList.textContent = "Kunde inte hämta produkter.";
  }
}

// lägga till en produkt
function setupAddProductHandler() {
  const form = document.getElementById("add-product-form");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("product-name").value.trim();
      const price = parseFloat(document.getElementById("product-price").value);
      if (!name || isNaN(price)) return;

      try {
        await addProduct(name, price);
        document.getElementById("product-name").value = "";
        document.getElementById("product-price").value = "";
        displayProducts();
      } catch (error) {
        console.error("Kunde inte lägga till produkt:", error);
      }
    });
  }
}

//  lista kunder
async function displayCustomers() {
  const customersList = document.getElementById("customers-list");
  customersList.innerHTML = "";

  try {
    const customers = await getCustomers();
    if (customers.length === 0) {
      customersList.textContent = "Inga kunder tillgängliga.";
      return;
    }

    customers.forEach(customer => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${customer.name}</span> - <span>${customer.contactPerson}</span>`;
      customersList.appendChild(li);
    });
  } catch (error) {
    console.error("Fel vid hämtning av kunder:", error);
    customersList.textContent = "Kunde inte hämta kunder.";
  }
}

//  lista leverantörer
async function displaySuppliers() {
  const suppliersList = document.getElementById("suppliers-list");
  suppliersList.innerHTML = "";

  try {
    const suppliers = await getSuppliers();
    if (suppliers.length === 0) {
      suppliersList.textContent = "Inga leverantörer tillgängliga.";
      return;
    }

    suppliers.forEach(supplier => {
      const li = document.createElement("li");
      li.textContent = `${supplier.name}`;
      suppliersList.appendChild(li);
    });
  } catch (error) {
    console.error("Fel vid hämtning av leverantörer:", error);
    suppliersList.textContent = "Kunde inte hämta leverantörer.";
  }
}


window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("menu-products").onclick = () => showSection("products");
  document.getElementById("menu-customers").onclick = () => showSection("customers");
  document.getElementById("menu-suppliers").onclick = () => showSection("suppliers");

  showSection("products");
  setupAddProductHandler();
});
