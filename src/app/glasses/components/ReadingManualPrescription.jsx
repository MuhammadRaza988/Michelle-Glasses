"use client";

import { useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import LensTypeSelection from "./LensTypeSelection";

const ReadingManualPrescription = ({ onBack, lensType, onAddToCart }) => {
  const [selectedMagnification, setSelectedMagnification] = useState("+0.25");
  const [currentView, setCurrentView] = useState("magnification-selection");

  // Generate magnification options from +0.25 to +6.00 with 0.25 increments
  const generateMagnificationOptions = () => {
    const options = [];
    for (let i = 0.25; i <= 6.0; i += 0.25) {
      const value = `+${i.toFixed(2)}`;
      options.push(value);
    }
    return options;
  };

  const magnificationOptions = generateMagnificationOptions();

  // Group options into rows of 6
  const groupedOptions = [];
  for (let i = 0; i < magnificationOptions.length; i += 6) {
    groupedOptions.push(magnificationOptions.slice(i, i + 6));
  }

  if (currentView === "lens-type-selection") {
    return (
      <LensTypeSelection
        onBack={() => setCurrentView("magnification-selection")}
        lensType={lensType}
        submissionMethod="Manually"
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
            <div className="text-lg font-medium text-gray-900">CNY 39.00</div>
          </div>

          <div className="mb-2">
            <span className="text-sm text-blue-600">• Reading</span>
          </div>
          <div className="mb-4">
            <span className="text-sm text-blue-600">• Manually</span>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY 39.00</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Magnification Selection */}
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
          <h2 className="text-xl font-semibold text-gray-900">Select a Magnification Strength</h2>
        </div>

        {/* Magnification Options Grid */}
        <div className="flex-1 px-8">
          <div className="space-y-3">
            {groupedOptions.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-6 gap-3">
                {row.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedMagnification(option)}
                    className={`p-3 border rounded-lg text-sm font-medium transition-all duration-200 ${
                      selectedMagnification === option
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-gray-50 text-gray-900 border-gray-200 hover:border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white space-y-4">
          {/* Grand Total */}
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">39.00</div>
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

export default ReadingManualPrescription;
