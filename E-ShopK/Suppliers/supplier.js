import { getSuppliers } from "../api/api.js";

export async function displaySuppliers() {
  const tbody = document.querySelector("#supplier-table tbody");
  if (!tbody) {
    console.warn("Kunde inte hitta <tbody> i #supplier-table");
    return;
  }

  try {
    const suppliers = await getSuppliers();

    tbody.innerHTML = "";
    suppliers.forEach(s => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${s.id}</td><td>${s.name}</td>`;
      tbody.appendChild(row);
    });
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="2">Kunde inte hämta data</td></tr>`;
  }
}