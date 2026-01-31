const API_BASE = "http://localhost:5053/api";





//hämta produkter
export async function getProducts() {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return await res.json();
}

//lägga till en produkt
export async function addProduct(productName, productPrice) {
  const res = await fetch(`${API_BASE}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: productName, price: productPrice })
  });
  if (!res.ok) throw new Error("Failed to add product");
  return await res.json();
}

//hämta kunder
export async function getCustomers() {
  const res = await fetch(`${API_BASE}/customers`);
  if (!res.ok) throw new Error("Failed to fetch customers");
  return await res.json();
}

//hämta leverantörer
export async function getSuppliers() {
  const res = await fetch(`${API_BASE}/suppliers`);
  if (!res.ok) throw new Error("Failed to fetch suppliers");
  return await res.json();
}
