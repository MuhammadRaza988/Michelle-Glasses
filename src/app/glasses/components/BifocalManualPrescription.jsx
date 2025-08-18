import React, { useState } from "react";
import { ArrowLeft, X, RefreshCw } from "lucide-react";
import LensTypeSelection from "./LensTypeSelection";

const BifocalManualPrescription = ({
  onBack,
  lensType,
  lensTypeId,
  onAddToCart,
  prescriptionData,
  onPrescriptionChange,
  priceBreakdown,
  loading
}) => {
  const [currentView, setCurrentView] = useState("prescription-form");

  const getPrismCost = () => {
    return priceBreakdown?.prismCost || 0;
  };

  if (currentView === "lens-type-selection") {
    return (
      <LensTypeSelection
        onBack={() => setCurrentView("prescription-form")}
        lensType={lensType}
        submissionMethod="Manually"
        prismCost={getPrismCost()}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );
  }

  // Generate SPH options from -20 to +20 in 0.25 increments
  const generateSphOptions = () => {
    const options = [];
    for (let i = -2000; i <= 2000; i += 25) {
      const value = (i / 100).toFixed(2);
      options.push(
        <option key={value} value={value}>
          {value > 0 ? `+${value}` : value}
        </option>
      );
    }
    return options;
  };

  // Generate CYL options from 0 to -6 in 0.25 increments
  const generateCylOptions = () => {
    const options = [
      <option key="" value="">
        0.00
      </option>
    ];
    for (let i = -25; i >= -600; i -= 25) {
      const value = (i / 100).toFixed(2);
      options.push(
        <option key={value} value={value}>
          {value}
        </option>
      );
    }
    return options;
  };

  // Generate AXIS options from 0 to 180
  const generateAxisOptions = () => {
    const options = [
      <option key="" value="">
        AXIS
      </option>
    ];
    for (let i = 0; i <= 180; i++) {
      options.push(
        <option key={i} value={i}>
          {i}
        </option>
      );
    }
    return options;
  };

  // Generate PD options
  const generatePdOptions = () => {
    const options = [];
    for (let i = 20; i <= 80; i++) {
      options.push(
        <option key={i} value={i}>
          +{i}
        </option>
      );
    }
    return options;
  };

  const handleAddToCart = () => {
    const orderData = {
      lensType,
      lensTypeId,
      prescription: prescriptionData,
      pricing: priceBreakdown,
      totalAmount: priceBreakdown.totalCost
    };
    onAddToCart(orderData);
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Product Display */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative">
            <img
              src="/images/michel-glasses.webp"
              alt="Michelle - Logical jump demo glasses"
              className="w-96 h-72 object-contain"
            />
          </div>
        </div>

        <div className="p-8 bg-white border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Michelle - Logical jump demo</h3>
            </div>
            <div className="text-lg font-medium text-gray-900">
              CNY {priceBreakdown?.basePrice?.toFixed?.(2) ?? "39.00"}
            </div>
          </div>

          <div className="mb-4">
            <span className="text-sm text-gray-600">• {lensType}</span>
          </div>

          {/* Price Breakdown */}
          {priceBreakdown?.prescriptionCost > 0 && (
            <div className="mb-4 text-sm text-gray-600 p-3 bg-gray-50 rounded-lg">
              <div className="font-medium mb-2 flex items-center gap-2">
                Prescription adjustments:
                {loading && <RefreshCw className="w-3 h-3 animate-spin" />}
              </div>
              {Object.entries(priceBreakdown.details).map(
                ([key, value]) =>
                  value > 0 && (
                    <div key={key} className="flex justify-between">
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
              CNY {priceBreakdown?.totalCost?.toFixed?.(2) ?? "39.00"}
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel - Prescription Entry */}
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

        {/* Title */}
        <div className="px-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Enter your prescription 1</h2>
          <p className="text-sm text-gray-600 mt-2">&nbsp;</p>
        </div>

        {/* Prescription Form */}
        <div className="flex-1 px-8 space-y-6 overflow-y-auto">
          {/* Main Prescription Table - mimic Single Vision layout */}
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
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.odSph}
                  onChange={(e) => onPrescriptionChange("odSph", e.target.value)}
                >
                  <option value="">0.00</option>
                  {generateSphOptions()}
                </select>
              </div>
              <div>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.odCyl}
                  onChange={(e) => onPrescriptionChange("odCyl", e.target.value)}
                >
                  {generateCylOptions()}
                </select>
              </div>
              <div>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.odAxis}
                  onChange={(e) => onPrescriptionChange("odAxis", e.target.value)}
                >
                  {generateAxisOptions()}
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
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.osSph}
                  onChange={(e) => onPrescriptionChange("osSph", e.target.value)}
                >
                  <option value="">0.00</option>
                  {generateSphOptions()}
                </select>
              </div>
              <div>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.osCyl}
                  onChange={(e) => onPrescriptionChange("osCyl", e.target.value)}
                >
                  {generateCylOptions()}
                </select>
              </div>
              <div>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.osAxis}
                  onChange={(e) => onPrescriptionChange("osAxis", e.target.value)}
                >
                  {generateAxisOptions()}
                </select>
              </div>
            </div>
          </div>

          {/* ADD Row for Bifocal/Progressive (styled like Single Vision sections) */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">ADD (Addition)</label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-gray-500">OD</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.odAdd}
                  onChange={(e) => onPrescriptionChange("odAdd", e.target.value)}
                >
                  <option value="">0.00</option>
                  {Array.from({ length: 16 }, (_, i) => {
                    const value = ((i + 1) * 0.25).toFixed(2);
                    return (
                      <option key={value} value={value}>
                        +{value}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-500">OS</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.osAdd}
                  onChange={(e) => onPrescriptionChange("osAdd", e.target.value)}
                >
                  <option value="">0.00</option>
                  {Array.from({ length: 16 }, (_, i) => {
                    const value = ((i + 1) * 0.25).toFixed(2);
                    return (
                      <option key={value} value={value}>
                        +{value}
                      </option>
                    );
                  })}
                </select>
              </div>
            </div>
          </div>

          {/* PD Row - match Single Vision layout and toggle behavior */}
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
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={prescriptionData.pdSph}
                onChange={(e) => onPrescriptionChange("pdSph", e.target.value)}
              >
                <option value="">+20</option>
                {generatePdOptions()}
              </select>
            </div>
            {prescriptionData.twoPdNumbers ? (
              <div>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  value={prescriptionData.pdAdd}
                  onChange={(e) => onPrescriptionChange("pdAdd", e.target.value)}
                >
                  <option value="">+20</option>
                  {generatePdOptions()}
                </select>
              </div>
            ) : (
              <div></div>
            )}
            <div></div>
          </div>

          {/* 2 PD Numbers Checkbox */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="twoPdNumbers"
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              checked={prescriptionData.twoPdNumbers}
              onChange={(e) => onPrescriptionChange("twoPdNumbers", e.target.checked)}
            />
            <label htmlFor="twoPdNumbers" className="text-sm text-gray-700">
              2 PD numbers
            </label>
            <span className="text-xs text-gray-500">2 PD numbers desc</span>
          </div>

          {/* Add Prism Checkbox */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="addPrism"
              checked={prescriptionData.addPrism}
              onChange={(e) => onPrescriptionChange("addPrism", e.target.checked)}
              className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
            />
            <label htmlFor="addPrism" className="text-sm text-gray-700">
              Add Prism
            </label>
          </div>

          {/* Prism Section - Only show if Add Prism is checked */}
          {prescriptionData.addPrism && (
            <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-sm font-medium text-gray-700">Prism Values</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500">Vertical (Δ)</label>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500">OD</label>
                    <input
                      type="number"
                      step="0.25"
                      min="0"
                      max="10"
                      placeholder="0.00"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      value={prescriptionData.odVertical}
                      onChange={(e) => onPrescriptionChange("odVertical", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-gray-500">OS</label>
                    <input
                      type="number"
                      step="0.25"
                      min="0"
                      max="10"
                      placeholder="0.00"
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      value={prescriptionData.osVertical}
                      onChange={(e) => onPrescriptionChange("osVertical", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-500">Base Direction</label>
                  <div className="space-y-2">
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      value={prescriptionData.odBase}
                      onChange={(e) => onPrescriptionChange("odBase", e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="UP">UP</option>
                      <option value="DOWN">DOWN</option>
                      <option value="IN">IN</option>
                      <option value="OUT">OUT</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <select
                      className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      value={prescriptionData.osBase}
                      onChange={(e) => onPrescriptionChange("osBase", e.target.value)}
                    >
                      <option value="">Select</option>
                      <option value="UP">UP</option>
                      <option value="DOWN">DOWN</option>
                      <option value="IN">IN</option>
                      <option value="OUT">OUT</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500">Horizontal (Δ)</label>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">OD</label>
                      <input
                        type="number"
                        step="0.25"
                        min="0"
                        max="10"
                        placeholder="0.00"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        value={prescriptionData.odHorizontal}
                        onChange={(e) => onPrescriptionChange("odHorizontal", e.target.value)}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-gray-500">OS</label>
                      <input
                        type="number"
                        step="0.25"
                        min="0"
                        max="10"
                        placeholder="0.00"
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        value={prescriptionData.osHorizontal}
                        onChange={(e) => onPrescriptionChange("osHorizontal", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Section - match Single Vision: show total + Next */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                {priceBreakdown?.totalCost?.toFixed?.(2) ?? "39.00"}
                {loading && <RefreshCw className="w-4 h-4 animate-spin text-gray-400" />}
              </div>
            </div>
          </div>

          <button
            onClick={() => setCurrentView("lens-type-selection")}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BifocalManualPrescription;
