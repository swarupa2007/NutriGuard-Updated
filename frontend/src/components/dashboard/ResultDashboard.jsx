import { useEffect, useState } from "react";
import analyzeProduct from "../../data/analysisRules";
import { decodeIngredients } from "../../data/ingredientDecoder";
import API_BASE_URL from "../../config/api";
function ResultDashboard({
  selectedUser,
  conditions = {},
  selectedProduct,
}) {
  if (!selectedProduct) {
    return (
      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-900 border border-red-500/40 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-red-400">
              No Product Selected
            </h2>

            <p className="text-gray-400 mt-2">
              Please search for a valid product before analyzing.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const product = selectedProduct;
  const nutrition = product.nutrition || {};

  const analysis = analyzeProduct(product, conditions);

  const verdictStyles = {
    GOOD: {
      card: "bg-emerald-500/10 border-emerald-500/40",
      text: "text-emerald-400",
      bar: "bg-emerald-500",
    },

    CAUTION: {
      card: "bg-orange-500/10 border-orange-500/40",
      text: "text-orange-400",
      bar: "bg-orange-500",
    },

    AVOID: {
      card: "bg-red-500/10 border-red-500/40",
      text: "text-red-400",
      bar: "bg-red-500",
    },

    INCOMPLETE: {
      card: "bg-gray-700/30 border-gray-600",
      text: "text-gray-300",
      bar: "bg-gray-500",
    },
  };

  const verdictStyle =
    verdictStyles[analysis.verdict] || verdictStyles.INCOMPLETE;

  const missingRequiredData = analysis.missingRequiredData || [];

  const hasIncompleteData = !analysis.isComplete;

 const [decodedIngredients, setDecodedIngredients] = useState([]);

useEffect(() => {
  let cancelled = false;

  async function loadIngredients() {
    const localResults = decodeIngredients({
      ingredients: product.ingredients || [],
      ingredientsText: product.ingredientsText || "",
    });

    setDecodedIngredients(localResults);

    const unknownIngredients = localResults.filter(
      (item) => !item.identified && item.originalName
    );

    if (unknownIngredients.length === 0) return;

    try {
      const response = await fetch(
         `${API_BASE_URL}/api/ingredients/decode-batch`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ingredients: unknownIngredients.map(
              (item) => item.originalName
            ),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Ingredient API request failed.");
      }

      const data = await response.json();

      if (!data.success || cancelled) return;

      const aiResults = new Map(
        data.results.map((item) => [item.originalName, item])
      );

      setDecodedIngredients((current) =>
        current.map((item) => {
          const aiResult = aiResults.get(item.originalName);

          if (!aiResult?.generatedBy) return item;

          return {
            ...item,
            category: aiResult.category,
            explanation: aiResult.explanation,
            generatedBy: aiResult.generatedBy,
          };
        })
      );
    } catch (error) {
      console.error("Ingredient explanation error:", error);
    }
  }

  loadIngredients();

  return () => {
    cancelled = true;
  };
}, [product]);

const ingredientCounts = decodedIngredients.reduce(
  (counts, ingredient) => {
    // Count only locally identified ingredients or known additive codes.
    if (
      !ingredient.identified ||
      !ingredient.purpose
    ) {
      return counts;
    }

    const purpose = ingredient.purpose.toLowerCase();
    const name = ingredient.displayName.toLowerCase();

    if (
      purpose.includes("preservative") ||
      name.includes("preservative")
    ) {
      counts.preservatives += 1;
    } else if (
      purpose.includes("food color") ||
      purpose.includes("food colour") ||
      purpose.includes("colouring") ||
      purpose.includes("coloring")
    ) {
      counts.colors += 1;
    } else if (
      purpose.includes("emulsifier") ||
      purpose.includes("thickener") ||
      purpose.includes("stabiliser") ||
      purpose.includes("stabilizer") ||
      purpose.includes("gelling agent") ||
      purpose.includes("humectant") ||
      purpose.includes("raising agent") ||
      purpose.includes("acidity regulator") ||
      purpose.includes("modified starch")
    ) {
      counts.additives += 1;
    }

    return counts;
  },
  {
    additives: 0,
    preservatives: 0,
    colors: 0,
  }
);
  let recommendationTitle;
  let recommendationMessage;

  if (analysis.verdict === "AVOID") {
    recommendationTitle = "Not recommended";

    recommendationMessage =
      "This product triggered multiple or significant concerns under the current NutriGuard screening rules. Review the warnings and product information.";
  } else if (analysis.verdict === "CAUTION") {
    recommendationTitle = "Review before choosing";

    recommendationMessage =
      "One or more concerns were detected based on the selected profile. Review the warnings and consider the quantity consumed.";
  } else if (analysis.verdict === "INCOMPLETE") {
    recommendationTitle = "More information needed";

    recommendationMessage =
      "The available product information is insufficient for a complete assessment against the selected profile. Do not interpret this result as confirmation that the product is suitable.";
  } else {
    recommendationTitle = "No configured concerns detected";

    recommendationMessage =
      "The current screening rules did not detect a concern in the available information. This does not guarantee that the product is healthy or suitable for everyone.";
  }

  return (
    <main className="flex-1 p-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}

        <div className="mb-8">
          <p className="text-emerald-400 font-medium mb-2">
            Analysis Complete
          </p>

          <h1 className="text-4xl font-bold text-white">
            Food Safety Report
          </h1>

          <p className="text-gray-400 mt-2">
            Personalized screening based on your selected profile.
          </p>
        </div>

        {/* Product Result */}

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>
              <p className="text-gray-400 text-sm mb-2">
                PRODUCT
              </p>

              <h2 className="text-3xl font-bold text-white">
                {product.name || "Unnamed Product"}
              </h2>

              <p className="text-gray-400 mt-1">
                {product.description}
              </p>
            </div>

            {/* Verdict */}

            <div
              className={`${verdictStyle.card} border rounded-xl px-8 py-5 text-center`}
            >
              <p className={`${verdictStyle.text} text-sm font-medium`}>
                SCREENING STATUS
              </p>

              <p className={`${verdictStyle.text} text-3xl font-bold mt-1`}>
                {analysis.verdict}
              </p>
            </div>

          </div>
        </div>

        {/* Score + Recommendation */}

        <div className="grid md:grid-cols-2 gap-6 mb-6">

          {/* Preliminary Screening Score */}

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-400 mb-3">
              Preliminary Screening Score
            </p>

            <div className="flex items-end gap-2">
              <span className={`text-5xl font-bold ${verdictStyle.text}`}>
                {hasIncompleteData ? "—" : analysis.score}
              </span>

              <span className="text-gray-500 mb-2">
                / 100
              </span>
            </div>

            {!hasIncompleteData && (
              <div className="bg-gray-700 h-3 rounded-full mt-4 overflow-hidden">
                <div
                  className={`${verdictStyle.bar} h-3 rounded-full transition-all`}
                  style={{ width: `${analysis.score}%` }}
                />
              </div>
            )}

            <p className="text-gray-400 text-sm mt-3">
              {hasIncompleteData
                ? "A complete score cannot be displayed because required product information is missing."
                : "This preliminary score reflects the configured NutriGuard screening rules. It is not a medical or official food safety rating."}
            </p>
          </div>

          {/* Personalized Recommendation */}

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <p className="text-gray-400 mb-3">
              Personalized Recommendation
            </p>

            <h3 className="text-xl font-semibold text-white mb-2">
              {recommendationTitle}
            </h3>

            <p className="text-gray-400">
              {recommendationMessage}
            </p>
             <div className="mt-5 pt-4 border-t border-gray-700">
  <h4 className="text-white font-semibold mb-3">
    Ingredient Composition
  </h4>

  <div className="space-y-3">
    <div className="flex justify-between">
      <span className="text-gray-400">Food Additives</span>
      <span className="text-white font-semibold">
        {ingredientCounts.additives}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-400">Food Preservatives</span>
      <span className="text-white font-semibold">
        {ingredientCounts.preservatives}
      </span>
    </div>

    <div className="flex justify-between">
      <span className="text-gray-400">Food Colors</span>
      <span className="text-white font-semibold">
        {ingredientCounts.colors}
      </span>
    </div>
  </div>
</div>

          </div>

        </div>

        {/* Why Product Was Flagged */}

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-5">
            Why was this product flagged?
          </h2>

          <div className="space-y-4">

           {/* Incomplete Information */}

{hasIncompleteData && (
  <div className="border border-orange-500/30 bg-orange-500/5 rounded-lg p-4">
    <h3 className="text-orange-300 font-semibold">
      Why is this analysis incomplete?
    </h3>

    <p className="text-gray-400 text-sm mt-2">
      NutriGuard could not complete the assessment because some
      required product information is missing or unverified.
    </p>

    {missingRequiredData.length > 0 && (
      <div className="mt-3">
        <p className="text-gray-200 text-sm font-medium">
          Information requiring attention:
        </p>

        <ul className="list-disc list-inside text-gray-400 text-sm mt-2 space-y-1">
          {missingRequiredData.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    )}

    <p className="text-gray-400 text-sm mt-3">
      This does not mean the product is harmful. It means
      NutriGuard needs more information before confirming its
      suitability for your selected dietary conditions.
    </p>
  </div>
)}
            {/* Analysis Warnings */}

            {analysis.warnings.length === 0 ? (
              !hasIncompleteData && (
                <p className="text-gray-400">
                  No specific concerns were detected by the current
                  screening rules. This is not a guarantee of product safety
                  or suitability.
                </p>
              )
            ) : (
              analysis.warnings.map((warning, index) => (
                <div key={index} className="flex gap-4">
                  <span className="text-yellow-400 text-xl">
                    {warning.severity === "info" ? "ℹ️" : "⚠️"}
                  </span>

                  <div>
                    <h3 className="text-white font-semibold">
                      {warning.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      {warning.message}
                    </p>
                  </div>
                </div>
              ))
            )}

          </div>
        </div>

        {/* Ingredient Decoder */}

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-2">
            Ingredient Decoder
          </h2>

          <p className="text-gray-400 text-sm mb-5">
            Plain-English explanations of ingredients identified from the
            product label. Unverified ingredients are clearly marked.
          </p>

          {decodedIngredients.length === 0 ? (
            <p className="text-gray-400">
              No ingredient information is available for this product.
            </p>
          ) : (
            <div className="space-y-4">
              {decodedIngredients.map((ingredient, index) => (
                <div
                  key={`${ingredient.originalName}-${index}`}
                  className="border border-gray-800 rounded-lg p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-white">
                      {ingredient.displayName}
                    </h3>
                  {ingredient.category && (
  <p className="text-emerald-400 text-xs font-medium mt-1">
    {ingredient.category}
  </p>
)}
              
                  </div>

                  {ingredient.originalName !== ingredient.displayName && (
                    <p className="text-gray-500 text-xs mt-1">
                      Label text: {ingredient.originalName}
                    </p>
                  )}

                 <p className="text-gray-300 text-sm mt-3">
  <span className="text-gray-200 font-medium">
    Purpose:
  </span>{" "}
  {ingredient.purpose}
</p>

{/* Ingredient Explanation */}
{ingredient.explanation && (
  <p className="text-gray-400 text-sm mt-2">
    <span className="text-gray-200 font-medium">
      Explanation:
    </span>{" "}
    {ingredient.explanation}
  </p>
)}

{ingredient.caution || ingredient.note ? (
  <p className="text-gray-400 text-sm mt-2">
    <span className="text-gray-200 font-medium">
      Note:
    </span>{" "}
    {ingredient.caution || ingredient.note}
  </p>
) : null}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Information + Active Profile */}

        <div className="grid md:grid-cols-2 gap-6">

          {/* Product Information */}

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Product Information
            </h2>

            <div className="space-y-3 text-gray-400">

              <p>
                <span className="text-gray-200 font-medium">
                  Category:
                </span>{" "}
                {product.category || "Not available"}
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Nutrition Basis:
                </span>{" "}
                {nutrition.basis || "Not available"}
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Calories:
                </span>{" "}
                {nutrition.calories ?? "Not available"} kcal
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Sugar:
                </span>{" "}
                {nutrition.totalSugar ?? "Not available"} g
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Sodium:
                </span>{" "}
                {nutrition.sodiumMg ??
                  nutrition.sodium ??
                  "Not available"} mg
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Fat:
                </span>{" "}
                {nutrition.fat ?? "Not available"} g
              </p>

            </div>
          </div>

          {/* Active User Profile */}

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              Active User Profile
            </h2>

            <div className="space-y-3 text-gray-400">

              <p>
                <span className="text-gray-200 font-medium">
                  User:
                </span>{" "}
                {selectedUser?.name || "Not available"}
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Age:
                </span>{" "}
                {selectedUser?.age ?? "Not available"}
              </p>

              <p>
                <span className="text-gray-200 font-medium">
                  Active Conditions:
                </span>{" "}
                {[
                  conditions.diabetes && "Diabetes",
                  conditions.hypertension && "Hypertension",
                  conditions.celiac && "Celiac Disease",
                  conditions.vegan && "Vegan",
                  conditions.lactose && "Lactose Intolerance",
                  conditions.avoidAdditives && "Avoid Artificial Additives",
                ]
                  .filter(Boolean)
                  .join(", ") || "None selected"}
              </p>

            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default ResultDashboard;
