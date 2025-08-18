"use client";

import { useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import OrderReview from "./OrderReview";

const TransitionsLensPackageSelection = ({
  onBack,
  lensType,
  submissionMethod,
  prismCost = 0,
  prescriptionData,
  selectedTransitionType,
  transitionPrice,
  onAddToCart
}) => {
  const [selectedPackage, setSelectedPackage] = useState("most-popular");
  const [currentView, setCurrentView] = useState("package-selection");

  const packageOptions = [
    {
      id: "standard",
      title: "Standard Lenses",
      description: "Quality 1.5 index lenses with anti-scratch and anti-reflective coatings.",
      price: "6.95",
      icon: (
        <div className="w-8 h-8 border-2 border-gray-300 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-gray-300 rounded-full"></div>
        </div>
      ),
      badge: null
    },
    {
      id: "most-popular",
      title: "Most Popular Lenses",
      description:
        "Quality 1.59 index lenses with UV protective, anti-scratch, anti-reflective coatings.",
      price: "19.95",
      icon: (
        <div className="w-8 h-8 border-2 border-blue-500 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
        </div>
      ),
      badge: "Recommended to you"
    },
    {
      id: "advanced",
      title: "Advanced Lenses",
      description:
        "Quality 1.6 index lenses with UV-protective, anti-scratch, anti-reflective, and water repellent coatings.",
      price: "99.95",
      originalPrice: "139.95",
      icon: (
        <div className="w-8 h-8 border-2 border-purple-500 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
        </div>
      ),
      badge: null
    }
  ];

  const calculateTotal = () => {
    const basePrice = 39.0;
    const selectedPackagePrice =
      packageOptions.find((pkg) => pkg.id === selectedPackage)?.price || "0";
    const packagePrice = Number.parseFloat(selectedPackagePrice);
    return (basePrice + prismCost + transitionPrice + packagePrice).toFixed(2);
  };

  const getTransitionDisplayName = () => {
    switch (selectedTransitionType) {
      case "gray":
        return "Transitions - Gray outdoors & clear indoors";
      case "brown":
        return "Transitions - Brown outdoors & clear indoors";
      case "amber":
        return "Transitions - Amber outdoors & clear indoors";
      default:
        return "Transitions";
    }
  };

  if (currentView === "order-review") {
    const orderData = {
      lensType,
      submissionMethod,
      prescriptionData,
      prismCost,
      selectedLensOption: "transitions",
      selectedPackage,
      packagePrice: Number.parseFloat(
        packageOptions.find((pkg) => pkg.id === selectedPackage)?.price || "0"
      ),
      transitionType: selectedTransitionType,
      transitionPrice
    };

    return (
      <OrderReview
        onBack={() => setCurrentView("package-selection")}
        orderData={orderData}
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
            <span className="text-sm text-blue-600">• {lensType}</span>
          </div>
          <div className="mb-2">
            <span className="text-sm text-blue-600">• {submissionMethod}</span>
          </div>
          {prismCost > 0 && (
            <div className="mb-2">
              <span className="text-sm text-blue-600">• Add Prism</span>
              <span className="text-sm text-gray-900 ml-16">CNY {prismCost.toFixed(2)}</span>
            </div>
          )}
          <div className="mb-4">
            <span className="text-sm text-blue-600">• {getTransitionDisplayName()}</span>
            <span className="text-sm text-gray-900 ml-16">CNY {transitionPrice.toFixed(2)}</span>
          </div>
          <div className="mb-4 text-sm text-gray-600">
            太阳下是
            {selectedTransitionType === "gray"
              ? "灰色的"
              : selectedTransitionType === "brown"
              ? "棕色的"
              : "Amber"}
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY {calculateTotal()}</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Lens Package Selection */}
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
          <h2 className="text-xl font-semibold text-gray-900">Choose your lens package</h2>
        </div>

        {/* Package Options */}
        <div className="flex-1 px-8 space-y-3 overflow-y-auto max-h-[340px]">
          {packageOptions.map((option) => (
            <div
              key={option.id}
              className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedPackage === option.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300"
              }`}
              onClick={() => setSelectedPackage(option.id)}
            >
              {/* Badge */}
              {option.badge && (
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  {option.badge}
                </div>
              )}

              <div className="flex items-start space-x-3">
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">{option.icon}</div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-medium text-gray-900">{option.title}</h3>
                    <div className="text-right">
                      <span className="text-sm font-medium text-gray-900">CNY {option.price}</span>
                      {option.originalPrice && (
                        <div className="text-xs text-gray-500 line-through">
                          CNY {option.originalPrice}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white space-y-4">
          {/* Grand Total */}
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">{calculateTotal()}</div>
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={() => setCurrentView("order-review")}
            className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransitionsLensPackageSelection;
