"use client";

import { useState } from "react";
import { ArrowLeft, X } from "lucide-react";
import OrderReview from "./OrderReview";
import LensPackageSelection from "./LensPackageSelection";

const SunPackageSelection = ({
  onBack,
  lensType,
  submissionMethod,
  prismCost = 0,
  prescriptionData,
  onAddToCart
}) => {
  const [selectedPackage, setSelectedPackage] = useState("polarized");
  const [selectedColor, setSelectedColor] = useState("");
  const [currentView, setCurrentView] = useState("package-selection");

  // Add: Navigation to lens package selection
  const navigateToLensPackage = () => {
    setCurrentView("lens-package-selection");
  };

  const packageOptions = [
    {
      id: "basic",
      title: "Basic",
      description: "Choose from these classic colors to make your own sunglasses.",
      price: "4.95",
      badge: null,
      colors: [
        { id: "basic-gray", color: "bg-gray-600", name: "Gray" },
        { id: "basic-brown1", color: "bg-amber-800", name: "Brown" },
        { id: "basic-brown2", color: "bg-amber-900", name: "Dark Brown" }
      ]
    },
    {
      id: "polarized",
      title: "Polarized",
      description:
        "Polarized lenses reduce extra bright light glares and hazy vision. An option that offers superior optical clarity and eye protection.",
      price: "59.00",
      badge: "Basic tint",
      colors: [
        { id: "polarized-gray", color: "bg-gray-800", name: "Dark Gray" },
        { id: "polarized-brown1", color: "bg-amber-800", name: "Brown" },
        { id: "polarized-brown2", color: "bg-amber-900", name: "Dark Brown" }
      ]
    },
    {
      id: "mirrored",
      title: "Mirrored",
      description: "Add flash to your style with mirrored lenses.",
      price: "29.00",
      badge: null,
      colors: [
        { id: "mirrored-silver", color: "bg-gray-300", name: "Silver" },
        { id: "mirrored-orange", color: "bg-orange-500", name: "Orange" },
        { id: "mirrored-blue", color: "bg-blue-500", name: "Blue" },
        { id: "mirrored-pink", color: "bg-pink-400", name: "Pink" },
        { id: "mirrored-teal", color: "bg-teal-500", name: "Teal" }
      ]
    },
    {
      id: "gradient",
      title: "Gradient",
      description:
        "Combine fashion with function with trendy gradient lenses that go from dark on the top to light on the bottom.",
      price: "9.95",
      badge: null,
      colors: [
        {
          id: "gradient-gray",
          color: "bg-gradient-to-b from-gray-700 to-gray-300",
          name: "Gray Gradient"
        },
        {
          id: "gradient-brown",
          color: "bg-gradient-to-b from-amber-800 to-amber-300",
          name: "Brown Gradient"
        },
        {
          id: "gradient-green",
          color: "bg-gradient-to-b from-green-700 to-green-300",
          name: "Green Gradient"
        },
        {
          id: "gradient-pink",
          color: "bg-gradient-to-b from-pink-600 to-pink-300",
          name: "Pink Gradient"
        },
        {
          id: "gradient-blue",
          color: "bg-gradient-to-b from-blue-700 to-blue-300",
          name: "Blue Gradient"
        }
      ]
    }
  ];

  const calculateTotal = () => {
    const basePrice = 39.0;
    const selectedPackagePrice =
      packageOptions.find((pkg) => pkg.id === selectedPackage)?.price || "0";
    const packagePrice = Number.parseFloat(selectedPackagePrice);
    return (basePrice + prismCost + packagePrice).toFixed(2);
  };

  if (currentView === "lens-package-selection") {
    // Render LensPackageSelection screen
    return (
      <LensPackageSelection
        onBack={() => setCurrentView("package-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        selectedLensOption={"sun"}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    );
  }

  if (currentView === "order-review") {
    const orderData = {
      lensType,
      submissionMethod,
      prescriptionData,
      prismCost,
      selectedLensOption: "sun",
      selectedPackage,
      packagePrice: Number.parseFloat(
        packageOptions.find((pkg) => pkg.id === selectedPackage)?.price || "0"
      )
    };

    return (
      <OrderReview
        onBack={() => setCurrentView("package-selection")}
        orderData={orderData}
        onAddToCart={onAddToCart}
      />
    );
  }

  const selectedPackageData = packageOptions.find((pkg) => pkg.id === selectedPackage);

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
            <span className="text-sm text-blue-600">• Sun</span>
            <span className="text-sm text-gray-900 ml-16">FREE</span>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY {calculateTotal()}</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Sun Package Selection */}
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
          <h2 className="text-xl font-semibold text-gray-900">Sun protection</h2>
        </div>

        {/* Package Options */}
        <div className="flex-1 px-8 space-y-3 overflow-y-auto">
          {packageOptions.map((option) => (
            <div
              key={option.id}
              className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedPackage === option.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300"
              }`}
              onClick={() => {
                setSelectedPackage(option.id);
                navigateToLensPackage(); // Navigate to lens package selection on click
              }}
            >
              {/* Badge */}
              {option.badge && (
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  {option.badge}
                </div>
              )}

              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-medium text-gray-900">{option.title}</h3>
                  <span className="text-sm font-medium text-gray-900">CNY {option.price}</span>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">{option.description}</p>

                {/* Color Options */}
                <div className="flex flex-wrap gap-2">
                  {option.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedColor(color.id);
                      }}
                      className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                        selectedColor === color.id
                          ? "border-blue-500 scale-110"
                          : "border-gray-300 hover:border-gray-400"
                      } ${color.color}`}
                      title={color.name}
                    />
                  ))}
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
            onClick={navigateToLensPackage} // Navigate to lens package selection on Next
            className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default SunPackageSelection;
