
import thresholds from "./thresholds";
import { decodeIngredients } from "./ingredientDecoder";

function getNumber(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) && number >= 0 ? number : null;
}

function getIngredients(product) {
  if (
    Array.isArray(product?.ingredients) &&
    product.ingredients.length > 0
  ) {
    return product.ingredients
      .map((item) => {
        if (typeof item === "object" && item !== null) {
          return String(
            item.name || item.text || item.id || ""
          ).trim();
        }

        return String(item || "").trim();
      })
      .filter(Boolean);
  }

  if (typeof product?.ingredientsText === "string") {
    return product.ingredientsText
      .split(/,(?![^()]*\))/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function hasTerm(text, terms) {
  return terms.some((term) => {
    const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escapedTerm}\\b`, "i").test(text);
  });
}

function analyzeProduct(product, conditions = {}) {
  const warnings = [];
  const missingRequiredData = [];

  let score = 100;

  const nutrition = product?.nutrition || {};
  const ingredients = getIngredients(product);

  const nutritionBasis = String(nutrition.basis || "")
    .toLowerCase()
    .replace(/\s+/g, "");

  const isPer100g =
    nutritionBasis === "100g" ||
    nutritionBasis === "per100g";

  const addWarning = (
    type,
    title,
    message,
    severity,
    deduction
  ) => {
    warnings.push({
      type,
      title,
      message,
      severity,
    });

    score -= deduction;
  };

  // --------------------------------------------------
  // 1. Baseline product information
  // --------------------------------------------------

  const calories = getNumber(nutrition.calories);
  const sugar = getNumber(nutrition.totalSugar);
  const sodium = getNumber(
    nutrition.sodiumMg ?? nutrition.sodium
  );
  const fat = getNumber(nutrition.fat);

  if (!nutritionBasis) {
    missingRequiredData.push("Nutrition basis");
  }

  if (calories === null) {
    missingRequiredData.push("Calories");
  }

  if (sugar === null) {
    missingRequiredData.push("Total sugar");
  }

  if (sodium === null) {
    missingRequiredData.push("Sodium");
  }

  if (fat === null) {
    missingRequiredData.push("Total fat");
  }

  if (ingredients.length === 0) {
    missingRequiredData.push("Ingredients");
  }

  // Additional requirements for selected conditions.

  if (conditions.diabetes && !isPer100g) {
    missingRequiredData.push(
      "Nutrition basis of 100 g for sugar screening"
    );
  }

   // --------------------------------------------------
  // 2. Condition-specific ingredient verification
  // --------------------------------------------------

  const decodedIngredients = decodeIngredients(ingredients);

  const unverifiedIngredients = decodedIngredients.filter(
    (item) => !item.identified
  );

  let relevantUnverifiedIngredients = [];

  const relevantTerms = [];

  if (conditions.celiac) {
    relevantTerms.push(
      "refined covering",
      "flavour",
      "flavor",
      "starch"
    );
  }

  if (conditions.vegan) {
    relevantTerms.push(
      "refined covering",
      "flavour",
      "flavor",
      "emulsifier",
      "glycerol",
      "glycerin"
    );
  }

  if (conditions.lactose) {
    relevantTerms.push(
      "refined covering",
      "flavour",
      "flavor"
    );
  }

  if (conditions.avoidAdditives) {
    relevantTerms.push(
      "emulsifier",
      "humectant",
      "raising agent",
      "stabilizer",
      "stabiliser",
      "acidity regulator",
      "preservative",
      "sweetener",
      "flavour",
      "flavor"
    );
  }

  relevantUnverifiedIngredients = unverifiedIngredients.filter(
    (item) => {
      const name = (item.originalName || "").toLowerCase();

      return relevantTerms.some((term) =>
        hasTerm(name, [term])
      );
    }
  );

  const hasUnresolvedDietaryInfo =
    relevantUnverifiedIngredients.length > 0;

  if (hasUnresolvedDietaryInfo) {
    const names = relevantUnverifiedIngredients
      .map((item) => item.originalName)
      .filter(Boolean);

    warnings.push({
      type: "ingredient_verification",
      title: "Some ingredients need verification",
      message: `These label entries need further checking: ${names.join(
        ", "
      )}. Their exact identity or source is not confirmed. This does not mean they are harmful.`,
      severity: "info",
    });
  }
   
  // --------------------------------------------------
  // 3. Sodium screening
  // --------------------------------------------------

  if (
    conditions.hypertension &&
    sodium !== null &&
    nutritionBasis
  ) {
    const dailyLimit = thresholds.sodium.whoMaxDailyMg;

    const highPercentage =
      thresholds.sodium.highPercentageOfDailyLimit;

    const percentage = (sodium / dailyLimit) * 100;

    if (percentage >= highPercentage) {
      const basisDescription = isPer100g
        ? "per 100 g"
        : `on the supplied nutrition basis (${nutrition.basis})`;

      addWarning(
        "sodium",
        "Higher sodium content",
        `Contains ${sodium} mg sodium ${basisDescription}. This represents ${percentage.toFixed(
          1
        )}% of the WHO recommended maximum daily intake of ${dailyLimit} mg. This is a product screening comparison, not an estimate of your daily intake.`,
        "high",
        25
      );
    }
  }

  
  // --------------------------------------------------
  // 4. Sugar screening
  // --------------------------------------------------

  const sugarScreeningThreshold =
    thresholds.sugar.projectTotalSugarScreeningPer100g;

  if (
    conditions.diabetes &&
    sugar !== null &&
    isPer100g &&
    sugar >= sugarScreeningThreshold
  ) {
    addWarning(
      "sugar",
      "Higher total sugar content",
      `Contains ${sugar} g total sugar per 100 g. This meets NutriGuard's preliminary screening threshold of ${sugarScreeningThreshold} g per 100 g. Consider serving size and total carbohydrate intake. This is a project screening rule, not an individual medical limit.`,
      "medium",
      20
    );
  }


  // --------------------------------------------------
  // 5. Additive code detection
  // --------------------------------------------------

  const additiveCodes = new Set();

  const suppliedAdditives = Array.isArray(product?.additives)
    ? product.additives
    : [];

  const extractAdditiveCodes = (value) => {
    const matches =
      value.match(
        /\b(?:INS\s*|E\s*)(\d{3,4}[a-z]?(?:\([ivx]+\))?)/gi
      ) || [];

    matches.forEach((code) => {
      additiveCodes.add(
        code.replace(/\s+/g, "").toUpperCase()
      );
    });
  };

  suppliedAdditives.forEach((item) => {
    const value =
      typeof item === "object" && item !== null
        ? String(item.name || item.code || item.id || "")
        : String(item || "");

    extractAdditiveCodes(value);
  });

  ingredients.forEach((ingredient) => {
    extractAdditiveCodes(ingredient);
  });

  if (conditions.avoidAdditives) {
  console.log("Avoid additives:", conditions.avoidAdditives);
  console.log("Detected additive codes:", [...additiveCodes]);
  console.log("Score before additive deduction:", score);

  if (additiveCodes.size > 0) {
    addWarning(
      "additives",
      "Additive codes detected",
      `The available product data contains these additive codes: ${[
        ...additiveCodes,
      ].join(", ")}. Their presence alone does not establish that they are harmful. Check their identity and permitted use against reliable references.`,
      "medium",
      5
    );

    console.log("Score after additive deduction:", score);
  } else if (ingredients.length > 0) {
    warnings.push({
      type: "additives",
      title: "Additive information needs review",
      message:
        "No explicitly labelled INS or E additive codes were detected. This does not mean the product is additive-free. Review the complete ingredient label.",
      severity: "info",
    });
  }
}
  // --------------------------------------------------
  // 6. Celiac screening
  // --------------------------------------------------
  // --------------------------------------------------
  // 6. Gluten screening
  // --------------------------------------------------

  if (conditions.celiac && ingredients.length > 0) {
    const glutenTerms = [
      "wheat",
      "wheat flour",
      "whole wheat",
      "durum",
      "semolina",
      "farina",
      "spelt",
      "einkorn",
      "emmer",
      "farro",
      "barley",
      "barley malt",
      "malt",
      "malt extract",
      "malt flavouring",
      "malt flavoring",
      "rye",
      "triticale",
      "bulgur",
      "couscous",
      "seitan",
      "gluten",
    ];

    const match = ingredients.find((item) =>
      hasTerm(item.toLowerCase(), glutenTerms)
    );

    if (match) {
      addWarning(
        "gluten",
        "Potential gluten source detected",
        `The ingredient label includes "${match}", which may contain gluten. Avoid relying on this product until its gluten status and cross-contamination information are verified.`,
        "high",
        40
      );
    }
  }

  // --------------------------------------------------
  // 7. Vegan screening
  // --------------------------------------------------

  if (conditions.vegan && ingredients.length > 0) {
    const animalTerms = [
     "gelatin",
  "egg",
  "honey",
  "meat",
  "chicken",
  "fish",
  "pork",
  "beef",
  "seafood",
    ];

    const match = ingredients.find((item) =>
      hasTerm(item.toLowerCase(), animalTerms)
    );

    if (match) {
      addWarning(
        "vegan",
        "Possible animal-derived ingredient",
        `The label data includes "${match}". Check the ingredient source and product labelling before deciding whether it is suitable for a vegan diet.`,
        "high",
        40
      );
    }
  }

  // --------------------------------------------------
  // 8. Lactose screening
  // --------------------------------------------------

  if (conditions.lactose && ingredients.length > 0) {
    const lactoseTerms = [
      "lactose",
      "milk powder",
      "milk",
      "butter",
      "whey powder",
      "milk solids",
      "milk",
      "whey",
    ];

    const match = ingredients.find((item) =>
      hasTerm(item.toLowerCase(), lactoseTerms)
    );

    if (match) {
      addWarning(
        "lactose",
        "Possible lactose source",
        `The label data includes "${match}". Confirm the actual lactose content with the package or manufacturer. The ingredient name alone does not establish the amount of lactose.`,
        "medium",
        25
      );
    }
  }

  // --------------------------------------------------
  // 9. Calculate score and verdict
  // --------------------------------------------------

  score = Math.max(0, Math.min(100, score));

  const hasSeriousScoreReduction = score < 50;

  const hasActionableWarnings = warnings.some(
    (warning) =>
      warning.severity === "high" ||
      warning.severity === "medium"
  );

  // Remove duplicate missing-data entries.
  const uniqueMissingData = [
    ...new Set(missingRequiredData),
  ];

  let verdict;

  if (hasSeriousScoreReduction) {
    verdict = "AVOID";
  } else if (hasActionableWarnings) {
    verdict = "CAUTION";
   } else if (uniqueMissingData.length > 0) {
    verdict = "INCOMPLETE";
  } else if (hasUnresolvedDietaryInfo) {
    verdict = "CAUTION";
  } else {
    verdict = "GOOD";
  }

  return {
    score,
    verdict,
    warnings,
    missingRequiredData: uniqueMissingData,
    missingNutrition: uniqueMissingData,
    hasIngredients: ingredients.length > 0,
    isComplete: uniqueMissingData.length === 0,
    unverifiedIngredients,
  };
}

export default analyzeProduct;
