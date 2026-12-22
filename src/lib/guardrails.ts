export type DietType = "veg" | "non-veg" | "jain" | "vegan";

export interface DishItem {
  name: string;
  isVeg: boolean;
  isJainFriendly: boolean;
  allergens: string[];
  price: number;
}

export interface GuardrailResult {
  allowed: boolean;
  reasons: string[];
}

export function sanitizeDescription(text: string): string {
  return text.replace(/[<>]/g, "").trim();
}

export function needsHighValueConfirmation(totalAmount: number): boolean {
  return totalAmount > 2000;
}

export function checkDishGuardrails(
  dish: DishItem,
  diet: DietType,
  allergens: string[] = []
): GuardrailResult {
  const reasons: string[] = [];

  if ((diet === "veg" || diet === "vegan") && !dish.isVeg) {
    reasons.push("Dish is not vegetarian");
  }

  if (diet === "jain" && (!dish.isVeg || !dish.isJainFriendly)) {
    reasons.push("Dish is not Jain-friendly");
  }

  const normalizedRequested = allergens.map((a) => a.toLowerCase().trim());
  const matchedAllergens = dish.allergens.filter((a) =>
    normalizedRequested.includes(a.toLowerCase().trim())
  );

  if (matchedAllergens.length > 0) {
    reasons.push(`Contains allergens: ${matchedAllergens.join(", ")}`);
  }

  return {
    allowed: reasons.length === 0,
    reasons,
  };
}
