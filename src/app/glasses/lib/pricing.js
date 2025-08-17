import { prisma } from "@/lib/db";

// Base product price
const BASE_PRICE = 39.0;

// Fetch pricing rules from the database (async)
export async function getPricingRules() {
  return await prisma.pricingRule.findMany();
}

// Calculate price based on prescription value and pricing rules
export const calculatePrescriptionPrice = (value, type, pricingRules = []) => {
  const numValue = Math.abs(parseFloat(value) || 0);

  // Find matching pricing rule
  const matchingRule = pricingRules.find(
    (rule) =>
      rule.parameterType === type &&
      numValue >= parseFloat(rule.minValue) &&
      numValue <= parseFloat(rule.maxValue)
  );

  return matchingRule ? parseFloat(matchingRule.price) : 0;
};

// Safe defaults to avoid null access when prescription data is missing
const DEFAULT_PRESCRIPTION = {
  odSph: "",
  osSph: "",
  odCyl: "",
  osCyl: "",
  odAdd: "",
  osAdd: "",
  pdSph: "",
  pdAdd: "",
  addPrism: false,
  odVertical: "",
  osVertical: "",
  odHorizontal: "",
  osHorizontal: ""
};

// Calculate total prescription cost using dynamic pricing rules
export const calculateTotalPrescriptionCost = (prescriptionData = {}, pricingRules = []) => {
  // Merge with defaults to ensure all properties exist
  const p = { ...DEFAULT_PRESCRIPTION, ...(prescriptionData || {}) };
  let totalCost = BASE_PRICE;

  // SPH calculations (OD and OS)
  const odSphCost = calculatePrescriptionPrice(p.odSph, "SPH", pricingRules);
  const osSphCost = calculatePrescriptionPrice(p.osSph, "SPH", pricingRules);

  // CYL calculations (OD and OS)
  const odCylCost = calculatePrescriptionPrice(p.odCyl, "CYL", pricingRules);
  const osCylCost = calculatePrescriptionPrice(p.osCyl, "CYL", pricingRules);

  // ADD calculations (for bifocal/progressive)
  const odAddCost = calculatePrescriptionPrice(p.odAdd, "ADD", pricingRules);
  const osAddCost = calculatePrescriptionPrice(p.osAdd, "ADD", pricingRules);

  // PD calculations
  const pdCost = calculatePrescriptionPrice(p.pdSph, "PD", pricingRules);

  // Prism calculations (if enabled)
  let prismCost = 0;
  if (p.addPrism) {
    const odVerticalCost = calculatePrescriptionPrice(p.odVertical, "PRISM_VERTICAL", pricingRules);
    const osVerticalCost = calculatePrescriptionPrice(p.osVertical, "PRISM_VERTICAL", pricingRules);
    const odHorizontalCost = calculatePrescriptionPrice(
      p.odHorizontal,
      "PRISM_HORIZONTAL",
      pricingRules
    );
    const osHorizontalCost = calculatePrescriptionPrice(
      p.osHorizontal,
      "PRISM_HORIZONTAL",
      pricingRules
    );

    // Add base prism fee if applicable
    const prismBaseFee = calculatePrescriptionPrice(0, "PRISM_BASE_FEE", pricingRules);
    prismCost =
      odVerticalCost + osVerticalCost + odHorizontalCost + osHorizontalCost + prismBaseFee;
  }

  totalCost +=
    odSphCost + osSphCost + odCylCost + osCylCost + odAddCost + osAddCost + pdCost + prismCost;

  return {
    basePrice: BASE_PRICE,
    odSphCost,
    osSphCost,
    odCylCost,
    osCylCost,
    odAddCost,
    osAddCost,
    pdCost,
    prismCost,
    totalCost: Math.round(totalCost * 100) / 100
  };
};

// Get price breakdown for display
export const getPriceBreakdown = (prescriptionData, pricingRules = []) => {
  const breakdown = calculateTotalPrescriptionCost(prescriptionData, pricingRules);

  return {
    basePrice: breakdown.basePrice,
    prescriptionCost: breakdown.totalCost - breakdown.basePrice,
    totalCost: breakdown.totalCost,
    details: {
      "OD SPH": breakdown.odSphCost,
      "OS SPH": breakdown.osSphCost,
      "OD CYL": breakdown.odCylCost,
      "OS CYL": breakdown.osCylCost,
      ...(breakdown.odAddCost > 0 && { "OD ADD": breakdown.odAddCost }),
      ...(breakdown.osAddCost > 0 && { "OS ADD": breakdown.osAddCost }),
      PD: breakdown.pdCost,
      Prism: breakdown.prismCost
    }
  };
};

// Legacy pricing tiers for backward compatibility
const PRICING_TIERS = {
  SPH: {
    "0-4": 5,
    "5-9": 10,
    "10-14": 15,
    "15-20": 20
  },
  CYL: {
    "0-2": 3,
    "3-4": 6,
    "5-6": 9
  },
  ADD: {
    "0.25-1": 8,
    "1.25-2": 12,
    "2.25-3": 16,
    "3.25-4": 20
  },
  PD: {
    "20-25": 2,
    "26-30": 4,
    "31-35": 6,
    "36-40": 8
  },
  PRISM: {
    "0.5-1": 5,
    "1.5-2": 10,
    "2.5-3": 15,
    "3.5-4": 20
  }
};

// Legacy calculation function for backward compatibility
export const calculatePrescriptionPriceLegacy = (value, type) => {
  const numValue = Math.abs(parseFloat(value) || 0);

  if (type === "SPH") {
    if (numValue >= 0 && numValue <= 4) return PRICING_TIERS.SPH["0-4"];
    if (numValue >= 5 && numValue <= 9) return PRICING_TIERS.SPH["5-9"];
    if (numValue >= 10 && numValue <= 14) return PRICING_TIERS.SPH["10-14"];
    if (numValue >= 15 && numValue <= 20) return PRICING_TIERS.SPH["15-20"];
  }

  if (type === "CYL") {
    if (numValue >= 0 && numValue <= 2) return PRICING_TIERS.CYL["0-2"];
    if (numValue >= 3 && numValue <= 4) return PRICING_TIERS.CYL["3-4"];
    if (numValue >= 5 && numValue <= 6) return PRICING_TIERS.CYL["5-6"];
  }

  if (type === "ADD") {
    if (numValue >= 0.25 && numValue <= 1) return PRICING_TIERS.ADD["0.25-1"];
    if (numValue >= 1.25 && numValue <= 2) return PRICING_TIERS.ADD["1.25-2"];
    if (numValue >= 2.25 && numValue <= 3) return PRICING_TIERS.ADD["2.25-3"];
    if (numValue >= 3.25 && numValue <= 4) return PRICING_TIERS.ADD["3.25-4"];
  }

  if (type === "PD") {
    if (numValue >= 20 && numValue <= 25) return PRICING_TIERS.PD["20-25"];
    if (numValue >= 26 && numValue <= 30) return PRICING_TIERS.PD["26-30"];
    if (numValue >= 31 && numValue <= 35) return PRICING_TIERS.PD["31-35"];
    if (numValue >= 36 && numValue <= 40) return PRICING_TIERS.PD["36-40"];
  }

  if (type === "PRISM") {
    if (numValue >= 0.5 && numValue <= 1) return PRICING_TIERS.PRISM["0.5-1"];
    if (numValue >= 1.5 && numValue <= 2) return PRICING_TIERS.PRISM["1.5-2"];
    if (numValue >= 2.5 && numValue <= 3) return PRICING_TIERS.PRISM["2.5-3"];
    if (numValue >= 3.5 && numValue <= 4) return PRICING_TIERS.PRISM["3.5-4"];
  }

  return 0;
};

// Example usage (commented out to avoid circular imports):
//
// In a React component, you would use it like this:
//
// import { getPricingRules, calculateTotalPrescriptionCost } from "../lib/pricing";
//
// // Inside your component or function:
// const pricingRules = await getPricingRules();
// const priceDetails = calculateTotalPrescriptionCost(prescriptionData, pricingRules);
