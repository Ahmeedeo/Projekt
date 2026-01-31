import { getCustomers } from "../api/api.js";

const customersList = document.getElementById("customers-list");

export async function displayCustomers() {
  try {
    const customers = await getCustomers();
    customersList.innerHTML = "";
    customers.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `${c.name} (Kontakt: ${c.contactPerson})`;
      customersList.appendChild(li);
    });
  } catch (error) {
    customersList.textContent = "Kunde inte hämta kunder.";
    console.error(error);
  }
}
