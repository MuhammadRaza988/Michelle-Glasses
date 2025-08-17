import { useState, useEffect, useCallback } from 'react';

export const usePricingRules = (lensTypeId = null, autoFetch = true) => {
  const [pricingRules, setPricingRules] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPricingRules = useCallback(async (forceRefresh = false) => {
    if (!autoFetch && !forceRefresh) return;

    try {
      setLoading(true);
      setError(null);

      const url = lensTypeId
        ? `/api/pricing-rules?lensTypeId=${lensTypeId}`
        : '/api/pricing-rules';

      const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0'
        }
      });

      if (!response.ok) throw new Error(`Failed to fetch pricing rules: ${response.status}`);

      const rules = await response.json();
      setPricingRules(rules);
      return rules;
    } catch (err) {
      console.error('Error fetching pricing rules:', err);
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [lensTypeId, autoFetch]);

  const createPricingRule = useCallback(async (ruleData) => {
    try {
      setLoading(true);
      const response = await fetch('/api/pricing-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ruleData),
      });

      if (!response.ok) throw new Error('Failed to create pricing rule');

      const newRule = await response.json();
      setPricingRules(prev => [...prev, newRule]);
      return newRule;
    } catch (err) {
      console.error('Error creating pricing rule:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePricingRule = useCallback(async (id, ruleData) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/pricing-rules/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ruleData),
      });

      if (!response.ok) throw new Error('Failed to update pricing rule');

      const updatedRule = await response.json();
      setPricingRules(prev => prev.map(rule => rule.id === id ? updatedRule : rule));
      return updatedRule;
    } catch (err) {
      console.error('Error updating pricing rule:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deletePricingRule = useCallback(async (id) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/pricing-rules/${id}`, { method: 'DELETE' });

      if (!response.ok) throw new Error('Failed to delete pricing rule');

      setPricingRules(prev => prev.filter(rule => rule.id !== id));
      return true;
    } catch (err) {
      console.error('Error deleting pricing rule:', err);
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      fetchPricingRules();
    }
  }, [fetchPricingRules]);

  return {
    pricingRules,
    loading,
    error,
    fetchPricingRules,
    createPricingRule,
    updatePricingRule,
    deletePricingRule,
    refreshPricingRules: () => fetchPricingRules(true)
  };
};
