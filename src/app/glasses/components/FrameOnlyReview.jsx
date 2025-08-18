"use client";

import { ArrowLeft, X } from "lucide-react";

const FrameOnlyReview = ({ onBack, onAddToCart }) => {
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
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {/* Glasses Image */}
        <div className="mb-8">
          <img
            src="/images/michel-glasses.webp"
            alt="Michelle - Logical jump demo glasses"
            className="w-80 h-60 object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="w-full max-w-md space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium text-gray-900">Michelle - Logical jump demo</span>
            <span className="text-lg font-medium text-gray-900">CNY 39.00</span>
          </div>

          <div className="border-b border-gray-200 pb-4">
            <span className="text-sm text-gray-600">• Frame only</span>
          </div>

          <div className="flex justify-between items-center pt-4">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY 39.00</span>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="px-8 py-6 space-y-4">
        {/* Grand Total Display */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">Grand total</span>
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">CNY</div>
            <div className="text-2xl font-bold text-gray-900">39.00</div>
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

export default FrameOnlyReview;
