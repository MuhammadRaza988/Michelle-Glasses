"use client";

import { useState } from "react";
import { X } from "lucide-react";

import Cart from "./Cart";
import OrderReview from "./OrderReview";
import SingleVision from "./SingleVision";
import { getIconComponent } from "../lib/icons";
import { useLensConfig } from "../hooks/useLensConfig";

const TOTAL_STEPS = 5;

const Dashboard = () => {
  const [progressStep, setProgressStep] = useState(1);
  const [selectedUsage, setSelectedUsage] = useState(null);
  const [currentView, setCurrentView] = useState("dashboard");
  const [selectedLensType, setSelectedLensType] = useState("");

  const { lensTypes, loading, error } = useLensConfig();
  const progressPercentage = (progressStep / TOTAL_STEPS) * 100;

  const handleProgressClick = () =>
    setProgressStep(progressStep < TOTAL_STEPS ? progressStep + 1 : 1);

  const handleUsageSelect = (lensType) => {
    setSelectedUsage(lensType.id);
    setCurrentView("single-vision");
    setSelectedLensType(lensType.title);
  };

  const renderView = () => {
    const viewProps = {
      onAddToCart: () => setCurrentView("cart"),
      onBack: () => setCurrentView("dashboard")
    };

    return currentView === "cart" ? (
      <Cart {...viewProps} />
    ) : selectedLensType === "Frame only" ? (
      <OrderReview {...viewProps} orderData={{ lensType: selectedLensType }} />
    ) : (
      <SingleVision {...viewProps} lensType={selectedLensType} />
    );
  };

  if (loading) {
    return <Loader message="Loading lens configurations..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={`Error loading lens configurations: ${error}`}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (currentView !== "dashboard") return renderView();

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel - Product */}
      <ProductPanel />

      {/* Right Panel - Usage Selection */}
      <div className="w-[520px] bg-white border-l border-gray-200 flex flex-col">
        <Header />
        <ProgressBar percentage={progressPercentage} onClick={handleProgressClick} />

        <div className="px-8 mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Choose your usage</h2>
          <p className="text-xs text-gray-500 mt-1">
            Auto-refreshing every 5 seconds • Last updated: {new Date().toLocaleTimeString()}
          </p>
        </div>

        <div className="flex-1 px-8 space-y-3">
          {lensTypes.map((lensType) => (
            <UsageOption
              key={lensType.id}
              lensType={lensType}
              selected={selectedUsage === lensType.id}
              onClick={() => handleUsageSelect(lensType)}
            />
          ))}
        </div>

        <BottomTotal />
      </div>
    </div>
  );
};

const Loader = ({ message }) => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
      <p className="text-gray-600">{message}</p>
    </div>
  </div>
);

const ErrorState = ({ message, onRetry }) => (
  <div className="min-h-screen bg-white flex items-center justify-center">
    <div className="text-center">
      <p className="text-red-600 mb-4">{message}</p>
      <button
        onClick={onRetry}
        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
      >
        Retry
      </button>
    </div>
  </div>
);

const ProductPanel = () => (
  <div className="flex-1 bg-gray-50 flex flex-col">
    <div className="flex-1 flex items-center justify-center p-8">
      <img
        src="/images/michel-glasses.webp"
        alt="Michelle - Logical jump demo glasses"
        className="w-96 h-72 object-contain"
      />
    </div>
    <div className="p-8 bg-white border-t border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Michelle - Logical jump demo</h3>
        <div className="text-lg font-medium text-gray-900">CNY 40.00</div>
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <span className="text-lg font-semibold text-gray-900">Grand total</span>
        <span className="text-lg font-semibold text-gray-900">CNY 40.00</span>
      </div>
    </div>
  </div>
);

const Header = () => (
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
);

const ProgressBar = ({ percentage, onClick }) => (
  <div className="px-8 mb-6">
    <div className="w-full h-1 bg-gray-200 rounded-full cursor-pointer" onClick={onClick}>
      <div
        className="h-full bg-purple-600 rounded-full transition-all duration-300 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  </div>
);

const UsageOption = ({ lensType, selected, onClick }) => {
  const Icon = getIconComponent(lensType.iconName);

  return (
    <div
      className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 
      ${
        selected
          ? "border-purple-600 bg-purple-50"
          : "border-gray-200 bg-gray-50 hover:border-gray-300"
      }`}
      onClick={onClick}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 mt-1">
          {Icon ? <Icon className="w-6 h-6 text-gray-500" /> : <DefaultIcon />}
        </div>
        <div className="flex-1">
          <h3 className="text-base font-medium text-gray-900 mb-1">{lensType.title}</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{lensType.description}</p>
        </div>
      </div>
    </div>
  );
};

const DefaultIcon = () => (
  <svg width="24" height="24" fill="currentColor" className="text-gray-500">
    <path
      d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 
      0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"
    />
  </svg>
);

const BottomTotal = () => (
  <div className="px-8 py-6 border-t border-gray-200 bg-white">
    <div className="flex justify-between items-center">
      <span className="text-lg font-semibold text-gray-900">Grand total</span>
      <div className="text-right">
        <div className="text-xs text-gray-500 mb-1">CNY</div>
        <div className="text-2xl font-bold text-gray-900">40.00</div>
      </div>
    </div>
  </div>
);

export default Dashboard;
