"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, X } from "lucide-react";
import FileUpload from "./FileUpload";
import EmailLater from "./EmailLater";
import BifocalManualPrescription from "./BifocalManualPrescription";
import { usePricing } from "../hooks/usePricing";

const BifocalAndProgressive = ({ onBack, lensType, onAddToCart, lensTypeId }) => {
  const [selectedMethod, setSelectedMethod] = useState("manually");
  const [currentView, setCurrentView] = useState("submission-methods");
  const [prescriptionData, setPrescriptionData] = useState({
    odSph: "",
    osSph: "",
    odCyl: "",
    osCyl: "",
    odAxis: "",
    osAxis: "",
    odAdd: "",
    osAdd: "",
    pdSph: "",
    pdAdd: "",
    twoPdNumbers: true,
    addPrism: false,
    odVertical: "",
    osVertical: "",
    odHorizontal: "",
    osHorizontal: "",
    odBase: "",
    osBase: ""
  });

  const { priceBreakdown, updatePriceBreakdown, loading, refreshPricing } = usePricing(lensTypeId);

  // Update price breakdown whenever prescription changes
  useEffect(() => {
    updatePriceBreakdown(prescriptionData);
  }, [prescriptionData, updatePriceBreakdown]);

  // Refresh pricing rules periodically to catch admin changes
  useEffect(() => {
    const interval = setInterval(() => {
      refreshPricing();
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [refreshPricing]);

  const submissionMethods = [
    {
      id: "manually",
      title: "Manually",
      description: "Enter your prescription details manually"
    },
    {
      id: "upload",
      title: "Upload a file",
      description: "Upload your prescription document"
    },
    {
      id: "email",
      title: "Email later",
      description: "Send prescription details via email"
    }
  ];

  const handlePrescriptionChange = (field, value) => {
    setPrescriptionData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  if (currentView === "manual-prescription") {
    return (
      <BifocalManualPrescription
        onBack={() => setCurrentView("submission-methods")}
        lensType={lensType}
        lensTypeId={lensTypeId}
        onAddToCart={onAddToCart}
        prescriptionData={prescriptionData}
        onPrescriptionChange={handlePrescriptionChange}
        priceBreakdown={priceBreakdown}
        loading={loading}
      />
    );
  } else if (currentView === "file-upload") {
    return (
      <FileUpload
        onBack={() => setCurrentView("submission-methods")}
        lensType={lensType}
        onAddToCart={onAddToCart}
        priceBreakdown={priceBreakdown}
      />
    );
  } else if (currentView === "email-later") {
    return (
      <EmailLater
        onBack={() => setCurrentView("submission-methods")}
        lensType={lensType}
        onAddToCart={onAddToCart}
        priceBreakdown={priceBreakdown}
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
            <div className="text-lg font-medium text-gray-900">
              CNY {priceBreakdown?.basePrice?.toFixed?.(2) ?? "39.00"}
            </div>
          </div>

          <div className="mb-4">
            <span className="text-sm text-gray-600">• {lensType}</span>
          </div>

          {/* Live Price Updates Indicator */}
          {loading && (
            <div className="mb-4 text-xs text-blue-600 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              Updating prices...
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

      {/* Right Panel - Submission Method Selection */}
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
          <h2 className="text-xl font-semibold text-gray-900">Choose your submission method</h2>
        </div>

        {/* Submission Method Options */}
        <div className="flex-1 px-8 space-y-3">
          {submissionMethods.map((method) => (
            <div
              key={method.id}
              className={`p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedMethod === method.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300"
              }`}
              onClick={() => {
                setSelectedMethod(method.id);
                if (method.id === "manually") {
                  setCurrentView("manual-prescription");
                } else if (method.id === "upload") {
                  setCurrentView("file-upload");
                } else if (method.id === "email") {
                  setCurrentView("email-later");
                }
              }}
            >
              <div className="flex items-center">
                <h3 className="text-base font-medium text-gray-900">{method.title}</h3>
              </div>
              <p className="text-sm text-gray-600 mt-1">{method.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom Total */}
        <div className="px-8 py-6 border-t border-gray-200 bg-white">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">CNY</div>
              <div className="text-2xl font-bold text-gray-900">
                {priceBreakdown?.totalCost?.toFixed?.(2) ?? "39.00"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BifocalAndProgressive;
