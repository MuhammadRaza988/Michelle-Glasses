import { useState, useEffect, useCallback } from "react";
import { calculateTotalPrescriptionCost } from "../lib/pricing";

// Default empty prescription to avoid nulls
const DEFAULT_PRESCRIPTION = {
  odSph: "",
  osSph: "",
  odCyl: "",
  osCyl: "",
  odAxis: "",
  osAxis: "",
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

export function usePricing(lensTypeId = null) {
  const [pricingRules, setPricingRules] = useState([]);
  const [priceBreakdown, setPriceBreakdown] = useState(() =>
    calculateTotalPrescriptionCost(DEFAULT_PRESCRIPTION, [])
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRules = useCallback(async () => {
    try {
      setLoading(true);
      const url = lensTypeId ? `/api/pricing-rules?lensTypeId=${lensTypeId}` : "/api/pricing-rules";
      const response = await fetch(url, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Failed to fetch pricing rules: ${response.status}`);
      const rules = await response.json();
      setPricingRules(rules);
      setError(null);
    } catch (err) {
      setError(err.message);
      setPricingRules([]);
    } finally {
      setLoading(false);
    }
  }, [lensTypeId]);

  useEffect(() => {
    fetchRules();
  }, [fetchRules]);

  // Allow caller to update price breakdown when inputs change
  const updatePriceBreakdown = useCallback(
    (prescription = DEFAULT_PRESCRIPTION) => {
      const breakdown = calculateTotalPrescriptionCost(prescription, pricingRules);
      setPriceBreakdown(breakdown);
      return breakdown;
    },
    [pricingRules]
  );

  // External trigger to refresh pricing rules (e.g., admin changed values)
  const refreshPricing = useCallback(() => fetchRules(), [fetchRules]);

  return {
    loading,
    error,
    pricingRules,
    priceBreakdown,
    updatePriceBreakdown,
    refreshPricing
  };
}
