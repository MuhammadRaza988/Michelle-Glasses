"use client";

import { ArrowLeft, X } from "lucide-react";
import { getPriceBreakdown } from "../lib/pricing";

const OrderReview = ({ onBack, orderData, onAddToCart }) => {
  const {
    lensType,
    submissionMethod,
    prescriptionData,
    prismCost,
    selectedLensOption,
    selectedPackage,
    packagePrice
  } = orderData;

  console.log(
    lensType,
    submissionMethod,
    prescriptionData,
    prismCost,
    selectedLensOption,
    selectedPackage,
    packagePrice
  );

  // Calculate dynamic pricing based on prescription data
  const priceBreakdown = getPriceBreakdown(prescriptionData);

  const calculateTotal = () => {
    const total =
      (isNaN(parseFloat(packagePrice)) ? 0 : parseFloat(packagePrice)) +
      (isNaN(parseFloat(priceBreakdown.totalCost)) ? 0 : parseFloat(priceBreakdown.totalCost)) +
      (isNaN(parseFloat(orderData.transitionPrice)) ? 0 : parseFloat(orderData.transitionPrice));
    return total.toFixed(2);
  };

  const getLensOptionDisplay = () => {
    switch (selectedLensOption) {
      case "clear":
        return "Clear";
      case "blue-light":
        return "Blue Light Filtering";
      case "transitions":
        if (orderData.transitionType) {
          switch (orderData.transitionType) {
            case "gray":
              return "Transitions - Gray outdoors & clear indoors";
            case "brown":
              return "Transitions - Brown outdoors & clear indoors";
            case "amber":
              return "Transitions - Amber outdoors & clear indoors";
            default:
              return "Transitions";
          }
        }
        return "Transitions";
      case "sun":
        return "Sun";
      default:
        return null;
    }
  };

  const getLensOptionPrice = () => {
    switch (selectedLensOption) {
      case "clear":
        return "FREE";
      case "blue-light":
        return "FREE";
      case "transitions":
        return null;
      case "sun":
        return "FREE";
      default:
        return null;
    }
  };

  const getPackageDisplay = () => {
    switch (selectedPackage) {
      case "standard":
        return "Standard Lenses";
      case "most-popular":
        return "Most Popular Lenses";
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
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
      <div className="text-center mb-8">
        <h1 className="text-xl font-semibold text-gray-900">Review your order</h1>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center px-8">
        {/* Glasses Image */}
        <div className="mb-8">
          <img
            src="/images/michel-glasses.webp"
            alt="Michelle - Logical jump demo glasses"
            className="w-80 h-60 object-contain"
          />
        </div>

        {/* Prescription Table */}
        {prescriptionData && (
          <div className="w-full max-w-2xl mb-8">
            <table className="w-full border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-left font-medium text-gray-900"></th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    SPH
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    CYL
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    AXIS
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    PD
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3 font-medium text-gray-900">OD</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odSph}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odCyl}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odAxis === "AXIS" ? "" : prescriptionData.odAxis}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.pdSph}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3 font-medium text-gray-900">OS</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osSph}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osCyl}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osAxis === "AXIS" ? "" : prescriptionData.osAxis}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.pdCyl}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Add Prism Table */}
        {prescriptionData && prescriptionData.addPrism && (
          <div className="w-full max-w-2xl mb-8">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Add Prism</h3>
            <table className="w-full border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 p-3 text-left font-medium text-gray-900"></th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    Vertical (Δ)
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    Base Direction
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    Horizontal (Δ)
                  </th>
                  <th className="border border-gray-300 p-3 text-center font-medium text-gray-900">
                    Base Direction
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 p-3 font-medium text-gray-900">OD</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odVertical}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odVerticalBase}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odHorizontal}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.odHorizontalBase}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 p-3 font-medium text-gray-900">OS</td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osVertical}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osVerticalBase}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osHorizontal}
                  </td>
                  <td className="border border-gray-300 p-3 text-center text-gray-700">
                    {prescriptionData.osHorizontalBase}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {/* Order Details */}
        <div className="w-full max-w-md space-y-4">
          {/* Product Info */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-medium text-gray-900">Michelle - Logical jump demo</h3>
              <div className="text-lg font-medium text-gray-900">
                CNY {priceBreakdown.basePrice.toFixed(2)}
              </div>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <div>{lensType ? `• ${lensType}` : null}</div>
              <div>{submissionMethod ? `• ${submissionMethod}` : null}</div>
            </div>

            {/* Prescription Cost Breakdown */}
            {priceBreakdown.prescriptionCost > 0 && (
              <div className="mt-3 p-3 bg-blue-50 rounded">
                <div className="text-sm font-medium text-blue-800 mb-2">Prescription Costs:</div>
                {Object.entries(priceBreakdown.details).map(
                  ([key, value]) =>
                    value > 0 && (
                      <div key={key} className="flex justify-between text-xs text-blue-700">
                        <span>{key}:</span>
                        <span>+CNY {value.toFixed(2)}</span>
                      </div>
                    )
                )}
              </div>
            )}
          </div>

          {/* Add Prism Cost */}
          {prismCost > 0 && (
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-green-900">Add Prism</h3>
                <div className="text-lg font-medium text-green-900">CNY {prismCost.toFixed(2)}</div>
              </div>
            </div>
          )}

          {/* Transition Cost */}
          {orderData.transitionPrice > 0 && (
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium text-purple-900">Transition</h3>
                <div className="text-lg font-medium text-purple-900">
                  CNY {orderData.transitionPrice.toFixed(2)}
                </div>
              </div>
            </div>
          )}

          {/* Lens Option Cost */}
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">
              {getLensOptionDisplay() ? `• ${getLensOptionDisplay()}` : null}
            </span>
            <span className="text-sm text-gray-900">{getLensOptionPrice()}</span>
          </div>

          {/* Package Cost */}
          <div className="flex justify-between">
            <span className="text-sm text-gray-600">
              {getPackageDisplay() ? `• ${getPackageDisplay()}` : null}
            </span>
            <span className="text-sm text-gray-900">
              CNY {parseFloat(packagePrice ?? 0).toFixed(2)}
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-gray-200">
          <span className="text-lg font-semibold text-gray-900">Grand total</span>
          <span className="text-lg font-semibold text-gray-900">CNY {calculateTotal()}</span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-8 py-6 space-y-4">
        {/* Grand Total Display */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">Grand total</span>
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">CNY</div>
            <div className="text-2xl font-bold text-gray-900">{calculateTotal()}</div>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={onAddToCart}
          className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default OrderReview;
