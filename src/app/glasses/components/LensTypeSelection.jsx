"use client";

import { useState, useEffect } from "react";
import { X, ArrowLeft } from "lucide-react";
import { getIconComponent } from "../lib/icons";
import LensPackageSelection from "./LensPackageSelection";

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
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLensOptions = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`/api/lens-subtypes`);
        if (!response.ok) throw new Error("Failed to fetch lens options");
        let data = await response.json();
        data = data.filter((option) => option.lensType.title === lensType);
        setLensOptions(data);
      } catch (error) {
        console.error("Error fetching lens options:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLensOptions();
  }, [lensType]);

  const handleLensOptionClick = (option) => {
    setCurrentView("lens-package-selection");
    setSelectedLensOption(option);
  };

  if (currentView === "lens-package-selection" && selectedLensOption) {
    return (
      <LensPackageSelection
        lensType={lensType}
        prismCost={prismCost}
        onAddToCart={onAddToCart}
        prescriptionData={prescriptionData}
        submissionMethod={submissionMethod}
        lensSubType={selectedLensOption.name}
        selectedLensOption={selectedLensOption.id}
        onBack={() => setCurrentView("lens-selection")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Product Display */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <img
            src="/images/michel-glasses.webp"
            alt="Michelle - Logical jump demo glasses"
            className="w-96 h-72 object-contain"
          />
        </div>

        <div className="p-8 bg-white border-t border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-medium text-gray-900">Michelle - Logical jump demo</h3>
            <div className="text-lg font-medium text-gray-900">CNY 39.00</div>
          </div>

          <div className="mb-2 text-sm text-blue-600">• {lensType?.title || "Lens Type"}</div>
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
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <p className="text-gray-500 text-sm">Loading lens options...</p>
            </div>
          ) : (
            <>
              {lensOptions.map((option) => {
                const IconComponent = getIconComponent(option.iconName);

                return (
                  <div
                    key={option.id}
                    className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedLensOption === option.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-gray-50 hover:border-gray-300"
                    }`}
                    onClick={() => handleLensOptionClick(option)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {IconComponent ? (
                          <IconComponent className="w-5 h-5 text-blue-500" />
                        ) : (
                          <div className="w-5 h-5 bg-gray-200 rounded flex items-center justify-center text-xs">
                            ?
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{option.name}</h3>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                    </div>
                    {option.isRecommended && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                        Recommended
                      </div>
                    )}
                  </div>
                );
              })}

              {!isLoading && lensOptions.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p>No lens options available for this lens type.</p>
                </div>
              )}
            </>
          )}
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
