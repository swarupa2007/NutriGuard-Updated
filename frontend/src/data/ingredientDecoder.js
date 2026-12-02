
const ingredientReference = [
  {
    names: ["water"],
    displayName: "Water",
    purpose: "Liquid ingredient and solvent.",
    explanation: "Helps dissolve or mix other ingredients.",
  },
  {
    names: ["carbonated water"],
    displayName: "Carbonated water",
    purpose: "Base ingredient in carbonated beverages.",
    explanation: "Water containing dissolved carbon dioxide, which produces carbonation.",
  },
  {
    names: ["sugar", "sucrose"],
    displayName: "Sugar (sucrose)",
    purpose: "Sweetener.",
    explanation: "Adds sweetness and contributes to carbohydrate intake.",
  },
  {
    names: ["dextrose"],
    displayName: "Dextrose (glucose)",
    purpose: "Sweetener.",
    explanation: "A simple sugar used to provide sweetness and energy.",
  },
  {
    names: ["iodised salt", "iodized salt"],
    displayName: "Iodised salt",
    purpose: "Salt and iodine source.",
    explanation: "Salt fortified with iodine. It contributes to sodium intake.",
  },
  {
    names: ["milk powder", "milk solids", "milk"],
    displayName: "Milk-derived ingredient",
    purpose: "May contribute protein, flavour, fat or texture.",
    explanation: "Milk-derived ingredients vary in lactose content. The name alone does not establish the amount.",
  },
  {
    names: ["whey powder", "whey"],
    displayName: "Whey",
    purpose: "Milk-derived ingredient.",
    explanation: "Whey is a milk-derived ingredient that may contain lactose.",
  },
  {
    names: ["wheat flour", "wheat"],
    displayName: "Wheat",
    purpose: "Grain ingredient.",
    explanation: "Wheat is used in flour and many other food ingredients.",
  },
  {
    names: ["tomato paste", "tomato puree", "tomato purée"],
    displayName: "Tomato paste or purée",
    purpose: "Flavour and texture ingredient.",
    explanation: "Processed tomato used to give sauces tomato flavour and body.",
  },
  {
    names: ["chilli puree", "chilli purée", "chili puree", "chili purée"],
    displayName: "Chilli purée",
    purpose: "Flavour ingredient.",
    explanation: "Processed chilli peppers add flavour and heat.",
  },
  {
    names: ["chilli powder", "chili powder"],
    displayName: "Chilli powder",
    purpose: "Seasoning.",
    explanation: "Ground chilli peppers used to add flavour and heat.",
  },
  {
    names: ["garlic powder"],
    displayName: "Garlic powder",
    purpose: "Seasoning.",
    explanation: "Dried, ground garlic used for flavour.",
  },
  {
    names: ["ginger powder"],
    displayName: "Ginger powder",
    purpose: "Seasoning.",
    explanation: "Dried, ground ginger used for flavour.",
  },
  {
    names: ["hydrogenated vegetable fat", "vegetable fat", "liquid vegetable fat"],
    displayName: "Vegetable fat",
    purpose: "Fat ingredient.",
    explanation: "Provides fat and contributes to the texture and consistency of the product. The exact oil composition depends on the label.",
  },
  {
    names: ["refined covering"],
    displayName: "Refined covering",
    purpose: "Compound ingredient.",
    explanation: "A prepared covering used on the product. Its individual components are listed separately on the package.",
    identified: false,
    note: "The complete composition should be checked using the original label.",
  },
  {
    names: ["gelatin"],
    displayName: "Gelatin",
    purpose: "Gelling agent.",
    explanation: "Usually derived from animal collagen; the source can vary.",
  },
  {
    names: ["soy lecithin", "lecithin"],
    displayName: "Lecithin",
    purpose: "Emulsifier.",
    explanation: "Helps ingredients such as oil and water mix. The source should be checked when relevant to allergies.",
  },

  // Generic categories: exact additive identity is not implied.
  {
    names: ["emulsifier", "emulsifiers"],
    displayName: "Emulsifiers",
    purpose: "Help ingredients such as oil and water mix.",
    explanation: "The exact emulsifier must be identified from its INS/E number or full ingredient name.",
    identified: false,
    note: "See the separately decoded additive codes, if provided.",
  },
  {
    names: ["humectant", "humectants"],
    displayName: "Humectants",
    purpose: "Help retain moisture.",
    explanation: "Humectants help prevent food from drying out. Different humectants have different properties.",
    identified: false,
    note: "See the separately decoded additive codes, if provided.",
  },
  {
    names: ["raising agent", "raising agents"],
    displayName: "Raising agents",
    purpose: "Help food rise or develop a lighter texture.",
    explanation: "Some raising agents release gas during food preparation or baking.",
    identified: false,
    note: "See the separately decoded additive codes, if provided.",
  },
  {
    names: ["stabilizer", "stabilizers", "stabiliser", "stabilisers"],
    displayName: "Stabilizers",
    purpose: "Help maintain consistent texture and structure.",
    explanation: "Different stabilizers perform different functions, such as maintaining suspension or texture.",
    identified: false,
    note: "See the separately decoded additive codes, if provided.",
  },
  {
    names: ["acidity regulator", "acidity regulators"],
    displayName: "Acidity regulators",
    purpose: "Control food acidity.",
    explanation: "The exact acidity-regulating substance is not specified by this category name alone.",
    identified: false,
    note: "See the separately decoded additive codes, if provided.",
  },
  {
    names: ["preservative", "preservatives"],
    displayName: "Preservatives",
    purpose: "Help preserve food.",
    explanation: "The exact preservative is not identified by this wording alone.",
    identified: false,
    note: "Check the package for its name or INS/E code.",
  },
  {
    names: ["sweetener", "sweeteners"],
    displayName: "Sweeteners",
    purpose: "Provide sweetness.",
    explanation: "The specific sweetener is not identified by this general term.",
    identified: false,
    note: "Check the complete label for the sweetener name or code.",
  },
  {
    names: ["flavour", "flavours", "flavor", "flavors", "contains added flavour"],
    displayName: "Flavouring",
    purpose: "Provides or modifies flavour.",
    explanation: "The specific flavouring substances and their sources are not identified by this wording.",
    identified: false,
    note: "Generic category only; specific flavouring information is unavailable.",
  },
  {
    names: ["acetic acid"],
    displayName: "Acetic acid (INS 260)",
    purpose: "Acidity regulator.",
    explanation: "Helps control acidity and can contribute a sour taste.",
  },
  {
    names: ["sodium benzoate"],
    displayName: "Sodium benzoate (INS 211)",
    purpose: "Preservative.",
    explanation: "Used to help inhibit the growth of certain microorganisms in foods.",
  },
  {
    names: ["acetylated distarch adipate"],
    displayName: "Acetylated distarch adipate (INS 1422)",
    purpose: "Modified starch and thickener.",
    explanation: "Helps provide or maintain the desired food texture.",
  },
  {
    names: ["xanthan gum"],
    displayName: "Xanthan gum (INS 415)",
    purpose: "Thickener and stabiliser.",
    explanation: "Helps control thickness and maintain a consistent texture.",
  },
  {
    names: ["sodium alginate"],
    displayName: "Sodium alginate (INS 401)",
    purpose: "Thickener and gelling agent.",
    explanation: "Used to change or maintain food texture.",
  },
];

const additiveCodes = {
  "1422": {
    name: "Acetylated distarch adipate",
    purpose: "Modified starch and thickener.",
    explanation: "Helps provide or maintain the desired food texture.",
  },
  "415": {
    name: "Xanthan gum",
    purpose: "Thickener and stabiliser.",
    explanation: "Helps control thickness and maintain a consistent texture.",
  },
  "401": {
    name: "Sodium alginate",
    purpose: "Thickener and gelling agent.",
    explanation: "Used to change or maintain food texture.",
  },
  "260": {
    name: "Acetic acid",
    purpose: "Acidity regulator.",
    explanation: "Helps control acidity and can contribute a sour taste.",
  },
  "211": {
    name: "Sodium benzoate",
    purpose: "Preservative.",
    explanation: "Used to help inhibit the growth of certain microorganisms in foods.",
  },
  "322": {
    name: "Lecithins",
    purpose: "Emulsifier.",
    explanation: "Help oil and water-based ingredients mix and remain distributed.",
  },
  "476": {
    name: "Polyglycerol polyricinoleate (PGPR)",
    purpose: "Emulsifier.",
    explanation: "Helps control the flow and consistency of chocolate and similar food products.",
  },
  "420": {
    name: "Sorbitol",
    purpose: "Humectant and sweetener.",
    explanation: "Helps retain moisture and can also contribute sweetness.",
  },
  "422": {
    name: "Glycerol (glycerin)",
    purpose: "Humectant.",
    explanation: "Helps retain moisture and maintain softness in food products.",
  },
  "500(ii)": {
    name: "Sodium hydrogen carbonate",
    purpose: "Raising agent.",
    explanation: "Can release carbon dioxide in food preparation, helping baked products rise.",
  },
  "503(ii)": {
    name: "Ammonium hydrogen carbonate",
    purpose: "Raising agent.",
    explanation: "Releases gases during heating and is used to help create a lighter texture in baked products.",
  },
  "407": {
    name: "Carrageenan",
    purpose: "Thickener and stabiliser.",
    explanation: "Used to help control texture and maintain consistency.",
  },
  "406": {
    name: "Agar",
    purpose: "Gelling agent and stabiliser.",
    explanation: "A seaweed-derived ingredient used to form gels and provide texture.",
  },
  "440": {
    name: "Pectins",
    purpose: "Gelling agent and thickener.",
    explanation: "Help form gels and provide texture in foods such as jams and fillings.",
  },
  "461": {
    name: "Methyl cellulose",
    purpose: "Thickener and stabiliser.",
    explanation: "Helps control texture and consistency in food products.",
  },
  "341(i)": {
    name: "Monocalcium phosphate",
    purpose: "Acidity regulator and raising agent.",
    explanation: "A calcium phosphate salt used in food formulations, including some raising-agent systems.",
  },
};

function cleanLabel(value) {
  return String(value ?? "")
    .trim()
    .replace(/[®™]/g, "")
    .replace(/\s+/g, " ")
    .replace(/[.,;:]+$/, "");
}

function normalize(value) {
  return cleanLabel(value)
    .toLowerCase()
    .replace(/\b1odised\b/g, "iodised")
    .replace(/\blodised\b/g, "iodised")
    .replace(/\blodized\b/g, "iodized")
    .replace(/\bpuree\b/g, "purée")
    .replace(/\s+/g, " ")
    .trim();
}

function findReference(value) {
  const normalized = normalize(value);

  return ingredientReference.find((item) =>
    item.names.some((name) => normalize(name) === normalized)
  );
}

function decodeOne(value) {
  const original = cleanLabel(
    typeof value === "object" && value !== null
      ? value.name || value.text || value.id || ""
      : value
  );

  const reference = findReference(original);

  if (reference) {
    return {
      originalName: original,
      displayName: reference.displayName,
      purpose: reference.purpose,
      explanation: reference.explanation,
      identified: reference.identified ?? true,
      note: reference.note || "",
    };
  }

  return {
    originalName: original,
    displayName: original || "Unidentified ingredient",
    purpose: "Not yet verified.",
    explanation: "NutriGuard does not yet have a verified explanation for this label entry.",
    identified: false,
    note: "Check the original package before relying on this identification.",
  };
}

function decodeCode(code) {
  const key = code.toLowerCase();
  const reference = additiveCodes[key];

  if (!reference) {
    return {
      code,
      displayName: `Unknown additive code INS ${code}`,
      purpose: "Additive identity not yet verified.",
      explanation: "This code is not yet included in the NutriGuard reference database.",
      identified: false,
      note: "Verify this code against a reliable food-additive reference.",
    };
  }

  return {
    code,
    displayName: `${reference.name} (INS ${code})`,
    purpose: reference.purpose,
    explanation: reference.explanation,
    identified: true,
    note: "",
  };
}

// Extract category/code groups from original label text.
function extractAdditiveGroups(text) {
  const results = [];

  const groupPattern =
    /([A-Z][A-Z\s-]{1,35}?)\s*[\[(]\s*((?:\d{3,4}\s*(?:\(\s*[ivx]+\s*\))?\s*[,/&]?\s*)+)\s*[\])]/gi;

  for (const match of text.matchAll(groupPattern)) {
    const category = cleanLabel(match[1]);

    const codes = [
      ...match[2].matchAll(
        /(\d{3,4})(?:\s*\(\s*(i{1,3}|iv|v)\s*\))?/gi
      ),
    ].map((item) =>
      item[2]
        ? `${item[1]}(${item[2].toLowerCase()})`
        : item[1]
    );

    if (!codes.length) continue;

    results.push({
      category,
      codes: [...new Set(codes)],
    });
  }

  return results;
}

export function decodeIngredient(value) {
  return decodeOne(value);
}

export function decodeIngredients(input) {
  // Backward compatibility with the previous array-based call.
  if (Array.isArray(input)) {
    return input.map(decodeOne);
  }

  if (typeof input === "string") {
    input = { ingredientsText: input, ingredients: [] };
  }

  if (!input || typeof input !== "object") {
    return [];
  }

  const ingredients = Array.isArray(input.ingredients)
    ? input.ingredients
    : [];

  const ingredientsText = String(input.ingredientsText || "");

  // Decode individual ingredients from the Open Food Facts array.
  const decoded = ingredients.map(decodeOne);

  // Recover numerical additive codes from the original label text.
  const groups = extractAdditiveGroups(ingredientsText);

  for (const group of groups) {
    const categoryDecoded = decodeOne(group.category);

    for (const code of group.codes) {
      const item = decodeCode(code);

      decoded.push({
        originalName: `${group.category} (${code})`,
        displayName: item.displayName,
        purpose: item.purpose,
        explanation: item.explanation,
        identified: item.identified,
        note: item.note,
        category: categoryDecoded.displayName,
      });
    }
  }

  // Avoid duplicate entries if the same code appears more than once.
  const seen = new Set();

  return decoded.filter((item) => {
    const key = `${item.originalName.toLowerCase()}|${item.displayName.toLowerCase()}`;

    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}