"use client";

import { useState } from "react";
import { X } from "lucide-react";
import SingleVision from "./SingleVision";
import BifocalAndProgressive from "./BifocalAndProgressive";
import Reading from "./Reading";
import LensTypeSelection from "./LensTypeSelection";
import FrameOnlyReview from "./FrameOnlyReview";
import Cart from "./Cart";
import { useLensConfig } from "../hooks/useLensConfig";
import { getIconComponent } from "../lib/icons";

const Dashboard = () => {
  const [progressStep, setProgressStep] = useState(1);
  const [selectedUsage, setSelectedUsage] = useState(null);
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedLensType, setSelectedLensType] = useState("");

  const { lensTypes, loading, error } = useLensConfig();

  const totalSteps = 5;
  const progressPercentage = (progressStep / totalSteps) * 100;

  const handleProgressClick = () => {
    if (progressStep < totalSteps) {
      setProgressStep(progressStep + 1);
    } else {
      setProgressStep(1); // Reset to beginning
    }
  };

  const handleUsageSelect = (lensType) => {
    setSelectedUsage(lensType.id);
    setSelectedLensType(lensType.title);

    // Map lens type IDs to view names
    const viewMapping = {
      "single-vision": "single-vision",
      "bifocal-progressive": "bifocal-progressive",
      reading: "reading",
      "non-prescription": "non-prescription",
      "frame-only": "frame-only"
    };

    setCurrentView(viewMapping[lensType.id] || "single-vision");
  };

  const handleAddToCart = () => {
    setCurrentView("cart");
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading lens configurations...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading lens configurations: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (currentView === "single-vision") {
    return (
      <SingleVision
        onBack={() => setCurrentView("dashboard")}
        lensType={selectedLensType}
        onAddToCart={handleAddToCart}
      />
    );
  }
  if (currentView === "bifocal-progressive") {
    return (
      <BifocalAndProgressive
        onBack={() => setCurrentView("dashboard")}
        lensType={selectedLensType}
        onAddToCart={handleAddToCart}
      />
    );
  }
  if (currentView === "reading") {
    return (
      <Reading
        onBack={() => setCurrentView("dashboard")}
        lensType={selectedLensType}
        onAddToCart={handleAddToCart}
      />
    );
  }
  if (currentView === "non-prescription") {
    return (
      <LensTypeSelection
        onBack={() => setCurrentView("dashboard")}
        lensType={selectedLensType}
        submissionMethod="Manually"
        onAddToCart={handleAddToCart}
      />
    );
  }
  if (currentView === "frame-only") {
    return (
      <FrameOnlyReview onBack={() => setCurrentView("dashboard")} onAddToCart={handleAddToCart} />
    );
  }
  if (currentView === "cart") {
    return <Cart onBack={() => setCurrentView("dashboard")} />;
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
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Michel - Logical jump demo</h3>
            </div>
            <div className="text-lg font-medium text-gray-900">CNY 39.00</div>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY 39.00</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Usage Selection */}
      <div className="w-[520px] bg-white border-l border-gray-200 flex flex-col">
        {/* Header with refresh and close buttons */}
        <div className="flex justify-between items-center p-4">
          <button
            onClick={() => window.location.reload()}
            className="px-3 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            title="Refresh to see latest changes from admin panel"
          >
            🔄 Refresh
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-8 mb-6">
          <div
            className="w-full h-1 bg-gray-200 rounded-full cursor-pointer"
            onClick={handleProgressClick}
          >
            <div
              className="h-full bg-purple-600 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Title and Status */}
        <div className="px-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Choose your usage</h2>
          <p className="text-xs text-gray-500 mt-1">
            Auto-refreshing every 5 seconds • Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>

        {/* Usage Options */}
        <div className="flex-1 px-8 space-y-3">
          {lensTypes.map((lensType) => {
            const Icon = getIconComponent(lensType.iconName);
            return (
              <div
                key={lensType.id}
                className={`p-4 border border-gray-200 rounded-lg cursor-pointer transition-all duration-200 hover:border-gray-300 ${
                  selectedUsage === lensType.id ? "border-purple-600 bg-purple-50" : "bg-gray-50"
                }`}
                onClick={() => handleUsageSelect(lensType)}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {Icon ? (
                      <Icon className="w-6 h-6 text-gray-500" />
                    ) : (
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="text-gray-500"
                      >
                        <path
                          d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"
                          fill="currentColor"
                        />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-medium text-gray-900 mb-1">{lensType.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{lensType.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Total */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">39.00</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
