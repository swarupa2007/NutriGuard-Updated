
async function getProductByBarcode(barcode) {
  const response = await fetch(
    `https://world.openfoodfacts.org/api/v3/product/${encodeURIComponent(barcode)}?product_type=food`,
    {
      headers: {
        "User-Agent": "NutriGuard/1.0 (Food product analyzer)",
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `Open Food Facts barcode request failed: HTTP ${response.status}`
    );
  }

  const data = await response.json();

  if (data.status !== 1 || !data.product) {
    throw new Error(`No product found for barcode ${barcode}`);
  }

  return data;
}

async function searchProductByName(name) {
  if (!name || !name.trim()) {
    throw new Error("Product name is required");
  }

  const searchUrl =
    `https://world.openfoodfacts.org/cgi/search.pl?` +
    `search_terms=${encodeURIComponent(name)}` +
    `&search_simple=1&action=process&json=1&page_size=20` +
    `&fields=code,product_name,brands`;

  const response = await fetch(searchUrl, {
    headers: {
      "User-Agent": "NutriGuard/1.0 (Food product analyzer)",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Open Food Facts search failed: HTTP ${response.status}`
    );
  }

  const data = await response.json();

  const products = (data.products || []).filter(
    (product) => product.code && product.product_name
  );

  if (products.length === 0) {
    throw new Error(`No matching products found for "${name}"`);
  }

  const normalize = (value) =>
    String(value || "").toLowerCase().trim().replace(/\s+/g, " ");

  const searchTerm = normalize(name);

  // Prefer an exact product-name match.
  let selectedProduct = products.find(
    (product) => normalize(product.product_name) === searchTerm
  );

  // Otherwise, use a result whose name contains the search term.
  if (!selectedProduct) {
    selectedProduct = products.find((product) =>
      normalize(product.product_name).includes(searchTerm)
    );
  }

  if (!selectedProduct) {
    throw new Error(
      `Search returned products, but none matched "${name}" closely enough.`
    );
  }

  console.log(
    "Open Food Facts selected:",
    selectedProduct.product_name,
    selectedProduct.code
  );

  return getProductByBarcode(selectedProduct.code);
}

module.exports = {
  getProductByBarcode,
  searchProductByName,
};
