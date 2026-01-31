import { getProducts, addProduct } from "../api/api.js";

export async function displayProducts() {
  const tableBody = document.querySelector("#product-table tbody");
  if (!tableBody) {
    console.warn("Kunde inte hitta <tbody> i #product-table");
    return;
  }

  try {
    const products = await getProducts();
    tableBody.innerHTML = "";
    products.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${p.id}</td><td>${p.name}</td><td>${p.price ?? "-"} kr</td>`;
      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error("Kunde inte hämta produkter:", error);
    tableBody.innerHTML = `<tr><td colspan="3">Kunde inte hämta produkter</td></tr>`;
  }
}

export function setupAddProductHandler() {
  const form = document.getElementById("add-product-form");
  const input = document.getElementById("product-name");

  if (!form || !input) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    try {
      await addProduct(name);
      input.value = "";
      await displayProducts();
    } catch (error) {
      alert("Kunde inte lägga till produkt.");
      console.error(error);
    }
  });
}