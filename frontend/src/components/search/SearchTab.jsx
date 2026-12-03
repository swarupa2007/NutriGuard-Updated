
import { useState } from "react";
import demoProducts from "../../data/demoProducts";
import API_BASE_URL from "../../config/api";
function SearchTab({ setSelectedProduct, onSearchResult }) {
  const [productName, setProductName] = useState("");
  const [product, setProduct] = useState(null);
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const normalize = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

  const searchProduct = async () => {
    const query = normalize(productName);

    if (!query) {
      setError("Please enter a product name.");
      setProduct(null);
      setMatches([]);
      setSelectedProduct(null);
      onSearchResult(false);
      return;
    }

    setProduct(null);
    setMatches([]);
    setError("");

    // Search only within the 50 demo products
    const results = demoProducts.filter((item) => {
      const searchableNames = [
        item.name,
        item.brand,
        ...item.searchTerms,
      ];

      return searchableNames.some((name) =>
        normalize(name).includes(query)
      );
    });

    if (results.length === 0) {
      setSelectedProduct(null);
      onSearchResult(false);
      setError(
        "Product not found in the NutriGuard 50-product demo catalogue."
      );
      return;
    }

    // Prefer an exact product-name match
    const exactMatch = results.find(
      (item) => normalize(item.name) === query
    );

    if (exactMatch) {
      await selectProduct(exactMatch);
      return;
    }

    if (results.length === 1) {
      await selectProduct(results[0]);
      return;
    }

    // Let the user choose when a search has multiple matches
    setMatches(results);
    setSelectedProduct(null);
    onSearchResult(false);
  };

  const selectProduct = async (selectedDemoProduct) => {
    setLoading(true);
    setError("");
    setMatches([]);
    setProduct(null);
    setSelectedProduct(null);
    onSearchResult(false);

    try {
      const response = await fetch(
          `${API_BASE_URL}/api/products/search?name=${encodeURIComponent(
          selectedDemoProduct.name
        )}`
      );

      if (!response.ok) {
        throw new Error("Product details are unavailable.");
      }

      const data = await response.json();
      console.log(
  "RAW INGREDIENT TEXT:",
  data.ingredientsText
);

console.log(
  "RAW INGREDIENT ARRAY:",
  JSON.stringify(data.ingredients, null, 2)
);
      console.log("PRODUCT NUTRITION:", data.nutrition);
console.log("FULL PRODUCT:", data);

      const completeProduct = {
        ...data,
        name: data.name || selectedDemoProduct.name,
        brand: data.brand || selectedDemoProduct.brand,
        category: data.category || selectedDemoProduct.category,
      };

      setProduct(completeProduct);
      setSelectedProduct(completeProduct);
      setError("");

      console.log("SELECTED DEMO PRODUCT:", selectedDemoProduct);
      console.log("PRODUCT FROM BACKEND:", completeProduct);
    } catch (err) {
      setSelectedProduct(null);
      onSearchResult(true);
      setError(
        `${selectedDemoProduct.name} is in the demo catalogue, but its product details could not be retrieved. You can use manual entry if available.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-gray-300 mb-2">
          Product Name
        </label>

        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchProduct();
          }}
          placeholder="Search one of the 50 demo products..."
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-emerald-500"
        />
      </div>

      <div className="text-sm text-gray-400">
        Example:
        <span className="text-emerald-400">
          {" "}Maggi, Coca-Cola, Oreo, Sprite
        </span>
      </div>

      <button
        onClick={searchProduct}
        disabled={loading}
        className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 px-8 py-3 rounded-lg text-white font-semibold"
      >
        {loading ? "Searching..." : "Search Product"}
      </button>

      {loading && (
        <p className="text-emerald-400">
          Retrieving product information...
        </p>
      )}

      {error && (
        <p className="text-red-400">
          {error}
        </p>
      )}

      {matches.length > 0 && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 space-y-3">
          <h3 className="text-white font-semibold">
            Select the product
          </h3>

          {matches.map((item) => (
            <button
              key={item.id}
              onClick={() => selectProduct(item)}
              className="block w-full text-left p-3 rounded-lg bg-gray-700 hover:bg-gray-600 text-white"
            >
              <span className="font-medium">{item.name}</span>
              <span className="block text-sm text-gray-400">
                {item.brand} · {item.category}
              </span>
            </button>
          ))}
        </div>
      )}

      {product && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
          <h3 className="text-xl font-semibold text-white">
            {product.name}
          </h3>

          <p className="text-gray-400 mt-1">
            {product.description || "Product information retrieved."}
          </p>

          <p className="text-gray-300 mt-3">
            Ingredients:{" "}
            {Array.isArray(product.ingredients)
              ? product.ingredients
                  .map((item) =>
                    typeof item === "object"
                      ? item.name || item.text || item.id || ""
                      : item
                  )
                  .filter(Boolean)
                  .join(", ")
              : product.ingredientsText || "Not available"}
          </p>

          <p className="text-emerald-400 text-sm mt-3">
            Product selected successfully.
          </p>
        </div>
      )}
    </div>
  );
}

export default SearchTab;
