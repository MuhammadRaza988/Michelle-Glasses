"use client";

import { useState, useEffect } from "react";
import { X, ArrowLeft } from "lucide-react";

import LensPackageSelection from "./LensPackageSelection";
import SunPackageSelection from "./SunPackageSelection";
import BlueLightPackageSelection from "./BlueLightPackageSelection";
import TransitionsPackageSelection from "./TransitionsPackageSelection";

const LensTypeSelection = ({
  onBack,
  lensType,
  submissionMethod,
  prismCost = 0,
  prescriptionData,
  onAddToCart
}) => {
  const [selectedLensOption, setSelectedLensOption] = useState(null);
  const [currentView, setCurrentView] = useState("lens-selection");
  const [lensOptions, setLensOptions] = useState([]);

  useEffect(() => {
    const fetchLensOptions = async () => {
      try {
        const response = await fetch("/glasses/app/api/lens-subtypes");
        if (!response.ok) throw new Error("Failed to fetch lens options");
        const data = await response.json();
        setLensOptions(data);
      } catch (error) {
        console.error("Error fetching lens options:", error);
      }
    };
    fetchLensOptions();
  }, []);

  const handleLensOptionClick = (optionId) => {
    setSelectedLensOption(optionId);
    if (optionId === "clear") setCurrentView("lens-package-selection");
    else if (optionId === "blue-light") setCurrentView("blue-light-package-selection");
    else if (optionId === "transitions") setCurrentView("transitions-package-selection");
    else if (optionId === "sun") setCurrentView("sun-package-selection");
  };

  // Handle sub-views
  if (currentView === "lens-package-selection")
    return (
      <LensPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        selectedLensOption={selectedLensOption}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );

  if (currentView === "blue-light-package-selection")
    return (
      <BlueLightPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );

  if (currentView === "transitions-package-selection")
    return (
      <TransitionsPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );

  if (currentView === "sun-package-selection")
    return (
      <SunPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Product Display */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <img
            src="/images/michel-glasses.webp"
            alt="Michel - Logical jump demo glasses"
            className="w-96 h-72 object-contain"
          />
        </div>

        <div className="p-8 bg-white border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-900">Michel - Logical jump demo</h3>
            <div className="text-lg font-medium text-gray-900">CNY 39.00</div>
          </div>

          <div className="mb-2 text-sm text-blue-600">• {lensType}</div>
          <div className="mb-2 text-sm text-blue-600">• {submissionMethod}</div>
          {prismCost > 0 && (
            <div className="mb-4 flex justify-between text-sm">
              <span className="text-blue-600">• Add Prism</span>
              <span className="text-gray-900">CNY {prismCost.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">
              CNY {(39 + prismCost).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel - Lens Type Selection */}
      <div className="w-[520px] bg-white border-l border-gray-200 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-8 mb-6">
          <div className="w-full h-1 bg-gray-200 rounded-full">
            <div className="h-full bg-purple-600 rounded-full w-full" />
          </div>
        </div>

        {/* Title */}
        <div className="px-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Choose your lens type</h2>
        </div>

        {/* Lens Options */}
        <div className="flex-1 px-8 space-y-3 overflow-y-auto">
          {lensOptions
            .filter((opt) => opt.lensType.title === lensType)
            .map((option) => (
              <div
                key={option.id}
                className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedLensOption === option.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-gray-50 hover:border-gray-300"
                }`}
                onClick={() => handleLensOptionClick(option.id)}
              >
                {option.badge && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                    {option.badge}
                  </div>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{option.name}</h3>
                <p className="text-sm text-gray-600">{option.description}</p>
              </div>
            ))}
        </div>

        {/* Bottom Section */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">{(39 + prismCost).toFixed(2)}</div>
            </div>
          </div>

          <button className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default LensTypeSelection;
