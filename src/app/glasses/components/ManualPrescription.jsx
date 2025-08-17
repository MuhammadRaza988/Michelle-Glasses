"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, X } from "lucide-react";
import { getPriceBreakdown } from "../lib/pricing";
import LensTypeSelection from "./LensTypeSelection";

const ManualPrescription = ({ onBack, lensType, onAddToCart }) => {
  const [formData, setFormData] = useState({
    odSph: "0.00",
    odCyl: "0.00",
    odAxis: "AXIS",
    osSph: "0.00",
    osCyl: "0.00",
    osAxis: "AXIS",
    pdSph: "20.5",
    pdCyl: "20.5",
    twoPdNumbers: true,
    addPrism: true,
    odVertical: "5.00",
    odVerticalBase: "Up",
    osVertical: "5.00",
    osVerticalBase: "Down",
    odHorizontal: "4.00",
    odHorizontalBase: "In",
    osHorizontal: "4.00",
    osHorizontalBase: "Out"
  });

  const [currentView, setCurrentView] = useState("prescription-form");
  const [priceBreakdown, setPriceBreakdown] = useState({
    basePrice: 39.0,
    prescriptionCost: 0,
    totalCost: 39.0,
    details: {}
  });

  // Generate number ranges with specific gaps
  const generateRange = (start, end, gap) => {
    // Parse to float if not integer
    let s = typeof start === "string" ? parseFloat(start) : start;
    let e = typeof end === "string" ? parseFloat(end) : end;
    let g = typeof gap === "string" ? parseFloat(gap) : gap;
    const values = [];
    for (let i = s; i <= e; i += g) {
      const value = i.toFixed(2).replace(/\.?0+$/, "");
      values.push(value === "0" ? "0.00" : i > 0 ? `+${value}` : value);
    }
    return values;
  };

  // State for dropdown ranges
  const [pdRange, setPdRange] = useState([]);
  const [cylRange, setCylRange] = useState([]);
  const [sphRange, setSphRange] = useState([]);
  const [axisRange, setAxisRange] = useState([]);
  const [verticalRange, setVerticalRange] = useState([]);
  const [horizontalRange, setHorizontalRange] = useState([]);

  // Fetch pricing rules once when component loads
  useEffect(() => {
    const fetchPricingRules = async () => {
      try {
        const pricingResponse = await fetch("/glasses/app/api/pricing-rules");
        if (!pricingResponse.ok) throw new Error("Failed to fetch pricing rules");

        const allPricingRules = await pricingResponse.json();
        console.log("Pricing Rules:", allPricingRules);
        console.log("For:", lensType);

        const pricingRule = allPricingRules.filter((rule) => rule.lensType.title === lensType);

        const pdRules = pricingRule.filter((rule) => rule.parameterType === "PD");
        const cylRules = pricingRule.filter((rule) => rule.parameterType === "CYL");
        const sphRules = pricingRule.filter((rule) => rule.parameterType === "SPH");
        const axisRules = pricingRule.filter((rule) => rule.parameterType === "AXIS");
        const prismVRules = pricingRule.filter((rule) => rule.parameterType === "Prism (Vertical)");
        const prismHRules = pricingRule.filter(
          (rule) => rule.parameterType === "Prism (Horizontal)"
        );

        setPdRange(
          pdRules.length
            ? ["n/a", ...generateRange(pdRules[0].minValue, pdRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
        setSphRange(
          sphRules.length
            ? ["n/a", ...generateRange(sphRules[0].minValue, sphRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
        setCylRange(
          cylRules.length
            ? ["n/a", ...generateRange(cylRules[0].minValue, cylRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
        setVerticalRange(
          prismVRules.length
            ? ["n/a", ...generateRange(prismVRules[0].minValue, prismVRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
        setHorizontalRange(
          prismHRules.length
            ? ["n/a", ...generateRange(prismHRules[0].minValue, prismHRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
        setAxisRange(
          axisRules.length
            ? ["n/a", ...generateRange(axisRules[0].minValue, axisRules[0].maxValue, 0.5)]
            : ["n/a"]
        );
      } catch (error) {
        console.error("Error fetching pricing rules:", error);
      }
    };

    fetchPricingRules();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // Update pricing whenever form data changes
  useEffect(() => {
    const breakdown = getPriceBreakdown(formData);
    setPriceBreakdown(breakdown);
  }, [formData]);

  const getPrismCost = () => {
    return priceBreakdown.details["Prism"] || 0;
  };

  if (currentView === "lens-type-selection") {
    return (
      <LensTypeSelection
        onBack={() => setCurrentView("prescription-form")}
        lensType={lensType}
        submissionMethod="Manually"
        prismCost={getPrismCost()}
        prescriptionData={formData}
        onAddToCart={onAddToCart}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Product Display */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative">
            <img
              src="/images/michel-glasses.webp"
              alt="Michel - Logical jump demo glasses"
              className="w-96 h-72 object-contain"
            />
          </div>
        </div>

        <div className="p-8 bg-white border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Michel - Logical jump demo</h3>
            </div>
            <div className="text-lg font-medium text-gray-900">
              CNY {priceBreakdown.basePrice.toFixed(2)}
            </div>
          </div>

          <div className="mb-2">
            <span className="text-sm text-blue-600">• Single Vision</span>
          </div>
          <div className="mb-4">
            <span className="text-sm text-blue-600">• Manually</span>
          </div>

          {/* Price Breakdown */}
          {priceBreakdown.prescriptionCost > 0 && (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-600 mb-2">Prescription Cost Breakdown:</div>
              {Object.entries(priceBreakdown.details).map(
                ([key, value]) =>
                  value > 0 && (
                    <div key={key} className="flex justify-between text-xs text-gray-600">
                      <span>{key}:</span>
                      <span>+CNY {value.toFixed(2)}</span>
                    </div>
                  )
              )}
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">
              CNY {priceBreakdown.totalCost.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel - Manual Prescription Form */}
      <div className="w-[520px] bg-white border-l border-gray-200 flex flex-col">
        {/* Header with back and close buttons */}
        <div className="flex justify-between items-center p-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Bar - Full */}
        <div className="px-8 mb-6">
          <div className="w-full h-1 bg-gray-200 rounded-full">
            <div className="h-full bg-purple-600 rounded-full w-full" />
          </div>
        </div>

        {/* Title and Account Info */}
        <div className="px-8 mb-6">
          Enter your prescription
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-xl font-semibold text-gray-900">Enter your prescription</h2>
            <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
              <span className="text-xs text-gray-400">?</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-3">&nbsp;</p>
          <button className="bg-black text-white px-4 py-2 rounded text-sm font-medium">
            Choose a saved prescription
          </button>
        </div>

        {/* Prescription Form */}
        <div className="flex-1 px-8 overflow-y-auto">
          <div className="space-y-6">
            {/* Main Prescription Table */}
            <div className="bg-white">
              {/* Table Header */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div></div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-medium text-gray-900">SPH</span>
                    <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-xs text-gray-400">?</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-medium text-gray-900">CYL</span>
                    <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-xs text-gray-400">?</span>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-medium text-gray-900">AXIS</span>
                    <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-xs text-gray-400">?</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* OD Row */}
              <div className="grid grid-cols-4 gap-4 mb-3">
                <div className="flex items-center">
                  <span className="font-medium text-gray-900">OD</span>
                </div>
                <div>
                  <select
                    value={formData.odSph}
                    onChange={(e) => handleInputChange("odSph", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {sphRange.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={formData.odCyl}
                    onChange={(e) => handleInputChange("odCyl", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {cylRange.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={formData.odAxis}
                    onChange={(e) => handleInputChange("odAxis", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option value="AXIS">AXIS</option>
                    {axisRange.map((value) => (
                      <option key={value} value={value}>
                        {value}°
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* OS Row */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="flex items-center">
                  <span className="font-medium text-gray-900">OS</span>
                </div>
                <div>
                  <select
                    value={formData.osSph}
                    onChange={(e) => handleInputChange("osSph", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {sphRange.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={formData.osCyl}
                    onChange={(e) => handleInputChange("osCyl", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {cylRange.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <select
                    value={formData.osAxis}
                    onChange={(e) => handleInputChange("osAxis", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    <option value="AXIS">AXIS</option>
                    {axisRange.map((value) => (
                      <option key={value} value={value}>
                        {value}°
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* PD Row */}
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="flex items-center">
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-gray-900">PD</span>
                    <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                      <span className="text-xs text-gray-400">?</span>
                    </div>
                  </div>
                </div>
                <div>
                  <select
                    value={formData.pdSph}
                    onChange={(e) => handleInputChange("pdSph", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  >
                    {pdRange.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
                {formData.twoPdNumbers ? (
                  <div>
                    <select
                      value={formData.pdCyl}
                      onChange={(e) => handleInputChange("pdCyl", e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    >
                      {pdRange.map((value) => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div></div>
                )}
                <div></div>
              </div>

              {/* 2 PD Numbers Checkbox */}
              <div className="mb-6">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.twoPdNumbers}
                    onChange={(e) => handleInputChange("twoPdNumbers", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="text-sm font-medium text-gray-900">2 PD numbers</span>
                </label>
                <p className="text-xs text-gray-500 ml-6">2 PD numbers desc</p>
              </div>

              {/* Add Prism Checkbox */}
              <div className="mb-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.addPrism}
                    onChange={(e) => handleInputChange("addPrism", e.target.checked)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="text-sm font-medium text-gray-900">Add Prism</span>
                  <div className="w-4 h-4 border border-gray-400 rounded-full flex items-center justify-center">
                    <span className="text-xs text-gray-400">?</span>
                  </div>
                </label>
              </div>

              {/* Prism Section */}
              {formData.addPrism && (
                <div className="space-y-4">
                  {/* Vertical Prism Header */}
                  <div className="grid grid-cols-4 gap-4">
                    <div></div>
                    <div className="text-center">
                      <span className="font-medium text-gray-900">Vertical (Δ)</span>
                    </div>
                    <div className="text-center">
                      <span className="font-medium text-gray-900">Base Direction</span>
                    </div>
                    <div></div>
                  </div>

                  {/* OD Vertical */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">OD</span>
                    </div>
                    <div>
                      <select
                        value={formData.odVertical}
                        onChange={(e) => handleInputChange("odVertical", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        {verticalRange.map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.odVerticalBase}
                        onChange={(e) => handleInputChange("odVerticalBase", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="Up">Up</option>
                        <option value="Down">Down</option>
                        <option value="n/a">n/a</option>
                      </select>
                    </div>
                    <div></div>
                  </div>

                  {/* OS Vertical */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">OS</span>
                    </div>
                    <div>
                      <select
                        value={formData.osVertical}
                        onChange={(e) => handleInputChange("osVertical", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        {verticalRange.map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.osVerticalBase}
                        onChange={(e) => handleInputChange("osVerticalBase", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="Down">Down</option>
                        <option value="Up">Up</option>
                        <option value="n/a">n/a</option>
                      </select>
                    </div>
                    <div></div>
                  </div>

                  {/* Horizontal Prism Header */}
                  <div className="grid grid-cols-4 gap-4">
                    <div></div>
                    <div className="text-center">
                      <span className="font-medium text-gray-900">Horizontal (Δ)</span>
                    </div>
                    <div className="text-center">
                      <span className="font-medium text-gray-900">Base Direction</span>
                    </div>
                    <div></div>
                  </div>

                  {/* OD Horizontal */}
                  <div className="grid grid-cols-4 gap-4">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">OD</span>
                    </div>
                    <div>
                      <select
                        value={formData.odHorizontal}
                        onChange={(e) => handleInputChange("odHorizontal", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        {horizontalRange.map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.odHorizontalBase}
                        onChange={(e) => handleInputChange("odHorizontalBase", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="In">In</option>
                        <option value="Out">Out</option>
                        <option value="n/a">n/a</option>
                      </select>
                    </div>
                    <div></div>
                  </div>

                  {/* OS Horizontal */}
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">OS</span>
                    </div>
                    <div>
                      <select
                        value={formData.osHorizontal}
                        onChange={(e) => handleInputChange("osHorizontal", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        {horizontalRange.map((value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.osHorizontalBase}
                        onChange={(e) => handleInputChange("osHorizontalBase", e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      >
                        <option value="Out">Out</option>
                        <option value="In">In</option>
                        <option value="n/a">n/a</option>
                      </select>
                    </div>
                    <div></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white space-y-4">
          {/* Grand Total */}
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">
                {priceBreakdown.totalCost.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentView("lens-type-selection")}
            className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManualPrescription;
