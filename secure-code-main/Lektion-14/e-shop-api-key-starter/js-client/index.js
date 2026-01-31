const productList = document.querySelector('#productList');

document.querySelector('#displayProducts').addEventListener('click', listProducts);
document.querySelector('#getProduct').addEventListener('click', getProduct);

const baseApiUrl = 'https://localhost:5001/api';

// ===========================================================================
// Modern security with Api Key
// ===========================================================================

async function listProducts() {
  // Using querystring for api key
  const response = await fetch(`${baseApiUrl}/products`);

  if (response.ok) {
    const result = await response.json();
    console.log(result);
    displayProducts(result.data);
  } else {
    if (response.status === 401) displayError();
  }
}

async function getProduct() {
  const response = await fetch(`${baseApiUrl}/products/5515b6d1-376e-4cdc-b76e-f7290c4823f3`);

  if (response.ok) {
    const result = await response.json();
    displayProduct(result.data);
  } else {
    if (response.status === 401) {
      displayError();
    }
  }
}

function displayProducts(products) {
  productList.innerHTML = '';

  for (let product of products) {
    const div = document.createElement('div');
    div.textContent = product.name;

    productList.appendChild(div);
  }
}

function displayProduct(product) {
  productList.innerHTML = '';
  const div = document.createElement('div');
  div.textContent = product.name;
  productList.appendChild(div);
}

function displayError() {
  productList.innerHTML = '<h2 style="color:red;">UNAUTHORIZED</h2>';
}
