export async function fetchPricingRules(lensTypeId?: string) {
  const url = lensTypeId 
    ? `/api/pricing-rules?lensTypeId=${lensTypeId}`
    : '/api/pricing-rules';
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch pricing rules');
  }
  return response.json();
}