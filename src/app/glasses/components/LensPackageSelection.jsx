"use client";

import OrderReview from "./OrderReview";
import { useState, useEffect } from "react";
import { ArrowLeft, X } from "lucide-react";
import { getIconComponent } from "../lib/icons";

const LensPackageSelection = ({
  onBack,
  lensType,
  lensSubType,
  submissionMethod,
  selectedLensOption,
  prismCost = 0,
  prescriptionData,
  onAddToCart
}) => {
  const [currentView, setCurrentView] = useState("package-selection");
  const [selectedPackageId, setSelectedPackageId] = useState(null);
  const [basePrice, setBasePrice] = useState(0);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch API lens packages
  useEffect(() => {
    async function fetchPackages() {
      try {
        const res = await fetch("/api/lens-packages");
        let data = await res.json();
        console.log(data);
        console.log("Fetched lens packages:", data);
        data = data.filter(
          (pkg) =>
            pkg.lensSubtype.lensType.title === lensType && pkg.lensSubtype.name === lensSubType
        );
        setPackages(data);
      } catch (err) {
        console.error("Failed to load lens packages", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPackages();
  }, []);

  const selectedPackage = packages.find((pkg) => pkg.id === selectedPackageId);

  const calculateTotal = () => {
    const pkgPrice = parseFloat(selectedPackage?.price || 0);
    return (basePrice + prismCost + pkgPrice).toFixed(2);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex">
        {/* Left Panel - Product Display */}
        <div className="flex-1 bg-gray-50 flex flex-col">
          <div className="flex-1 flex items-center justify-center p-8">
            <img
              src="/images/michel-glasses.webp"
              alt="Michelle glasses demo"
              className="w-96 h-72 object-contain"
            />
          </div>
        </div>

        {/* Right Panel - Loading */}
        <div className="w-[520px] bg-white border-l border-gray-200 flex flex-col">
          <div className="flex justify-between items-center p-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="px-8 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Choose your lens package</h2>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-4">
            <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
            <p className="text-gray-500 text-sm">Loading lens packages...</p>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === "order-review") {
    const orderData = {
      lensType,
      submissionMethod,
      prescriptionData,
      prismCost,
      selectedLensOption,
      selectedPackage,
      packagePrice: selectedPackage?.price || 0
    };

    return (
      <OrderReview
        orderData={orderData}
        onAddToCart={onAddToCart}
        onBack={() => setCurrentView("package-selection")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel */}
      <div className="flex-1 bg-gray-50 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <img
            src="/images/michel-glasses.webp"
            alt="Michelle glasses demo"
            className="w-96 h-72 object-contain"
          />
        </div>

        {/* Order Summary */}
        <div className="p-8 bg-white border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Michelle - Demo</h3>
          <div className="text-sm text-blue-600 mb-1">• {lensType}</div>
          <div className="text-sm text-blue-600 mb-1">• {submissionMethod}</div>
          {prismCost > 0 && (
            <div className="flex justify-between text-sm text-blue-600 mb-1">
              <span>• Prism</span>
              <span className="text-gray-900">CNY {prismCost.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between border-t pt-4 mt-4">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY {calculateTotal()}</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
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

        <div className="px-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Choose your lens package</h2>
        </div>

        {/* Lens Package Cards */}
        <div className="flex-1 px-8 space-y-3 overflow-y-auto">
          {packages.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No lens packages available at the moment.</p>
            </div>
          ) : (
            packages.map((pkg) => {
              const IconComponent = getIconComponent(pkg.iconName);
              const hasDiscount =
                pkg.originalPrice && Number(pkg.originalPrice) > Number(pkg.price);

              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackageId(pkg.id)}
                  className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedPackageId === pkg.id
                      ? "border-purple-600 bg-purple-50 shadow-md"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {IconComponent ? (
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            selectedPackageId === pkg.id ? "bg-purple-100" : "bg-gray-100"
                          }`}
                        >
                          <IconComponent
                            className={`w-5 h-5 ${
                              selectedPackageId === pkg.id ? "text-purple-600" : "text-gray-600"
                            }`}
                          />
                        </div>
                      ) : (
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-500">
                            {pkg.title?.[0] || "L"}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-gray-900 leading-tight">
                            {pkg.title}
                          </h3>
                          {pkg.isRecommended && (
                            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                              Recommended
                            </span>
                          )}
                        </div>
                        <div className="text-right ml-4">
                          {hasDiscount && (
                            <div className="text-sm text-gray-400 line-through">
                              CNY {pkg.originalPrice}
                            </div>
                          )}
                          <div className="text-lg font-bold text-gray-900">CNY {pkg.price}</div>
                          {hasDiscount && (
                            <div className="text-xs text-green-600 font-medium">
                              Save CNY {(Number(pkg.originalPrice) - Number(pkg.price)).toFixed(0)}
                            </div>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{pkg.description}</p>
                    </div>
                  </div>

                  {/* Selection indicator */}
                  {selectedPackageId === pkg.id && (
                    <div className="absolute top-3 left-3 w-4 h-4 bg-purple-600 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Section */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-2xl font-bold text-gray-900">CNY {calculateTotal()}</span>
          </div>

          <button
            onClick={() => setCurrentView("order-review")}
            disabled={!selectedPackageId}
            className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-purple-700 transition disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default LensPackageSelection;
