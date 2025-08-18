"use client";

import { Trash2, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { getPriceBreakdown } from "../lib/pricing";

const Cart = ({ onBack, onCheckout, cartItems = [] }) => {
  // Sample cart item data - in a real app this would come from state management
  const defaultCartItems = [
    {
      id: 1,
      name: "Michelle - Logical jump demo",
      basePrice: 39.0,
      image: "/images/michel-glasses.webp",
      prescription: {
        odSph: "0.00",
        odCyl: "0.00",
        odAxis: "AXIS",
        osSph: "0.00",
        osCyl: "0.00",
        osAxis: "AXIS",
        pdSph: "20.5",
        pdCyl: "20.5",
        addPrism: true,
        odVertical: "5.00",
        odVerticalBase: "Up",
        osVertical: "5.00",
        osVerticalBase: "Down",
        odHorizontal: "4.00",
        odHorizontalBase: "In",
        osHorizontal: "4.00",
        osHorizontalBase: "Out"
      },
      selections: {
        lensType: "Clear",
        lensPackage: "Standard Lenses(+6.95 CNY)",
        submissionMethod: "Manually",
        usage: "Single Vision",
        addPrism: "+19.00 CNY"
      },
      quantity: 1
    }
  ];

  const [items, setItems] = useState(cartItems.length > 0 ? cartItems : defaultCartItems);
  const [priceBreakdowns, setPriceBreakdowns] = useState({});

  // Calculate price breakdowns for all items
  useEffect(() => {
    const breakdowns = {};
    items.forEach((item) => {
      if (item.prescription) {
        breakdowns[item.id] = getPriceBreakdown(item.prescription);
      }
    });
    setPriceBreakdowns(breakdowns);
  }, [items]);

  const calculateTotal = () => {
    return items
      .reduce((total, item) => {
        const breakdown = priceBreakdowns[item.id];
        const itemTotal = breakdown ? breakdown.totalCost : item.basePrice || 39.0;
        return total + itemTotal * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const removeItem = (itemId) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Go back"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-2xl font-semibold text-gray-900">Your cart</h1>
          </div>
          <button onClick={onBack} className="text-blue-600 hover:text-blue-700 text-sm underline">
            Continue shopping
          </button>
        </div>
      </div>

      {/* Cart Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Your cart is empty</p>
            <button onClick={onBack} className="mt-4 text-blue-600 hover:text-blue-700 underline">
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-sm font-medium text-gray-500 uppercase tracking-wide">
              <div className="col-span-6">PRODUCT</div>
              <div className="col-span-2 text-center">QUANTITY</div>
              <div className="col-span-4 text-right">TOTAL</div>
            </div>

            {/* Cart Items */}
            <div className="space-y-6 py-6">
              {items.map((item) => {
                const breakdown = priceBreakdowns[item.id];
                const itemTotal = breakdown ? breakdown.totalCost : item.basePrice || 39.0;

                return (
                  <div key={item.id} className="grid grid-cols-12 gap-4 items-start">
                    {/* Product Info */}
                    <div className="col-span-6 flex space-x-4">
                      <div className="w-20 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">{item.name}</h3>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>
                            Base Price: ¥
                            {breakdown?.basePrice.toFixed(2) || item.basePrice.toFixed(2)}
                          </div>

                          {/* Prescription Details */}
                          <div className="mt-2 p-2 bg-gray-50 rounded text-xs">
                            <div>
                              <strong>OD:</strong> SPH: {item.prescription.odSph}, CYL:{" "}
                              {item.prescription.odCyl}
                            </div>
                            <div>
                              <strong>OS:</strong> SPH: {item.prescription.osSph}, CYL:{" "}
                              {item.prescription.osCyl}
                            </div>
                            <div>
                              <strong>PD:</strong> {item.prescription.pdSph}
                            </div>
                            {item.prescription.addPrism && (
                              <div>
                                <strong>Prism:</strong> Added
                              </div>
                            )}
                          </div>

                          {/* Price Breakdown */}
                          {breakdown && breakdown.prescriptionCost > 0 && (
                            <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                              <div className="font-medium text-blue-800 mb-1">
                                Prescription Costs:
                              </div>
                              {Object.entries(breakdown.details).map(
                                ([key, value]) =>
                                  value > 0 && (
                                    <div key={key} className="flex justify-between text-blue-700">
                                      <span>{key}:</span>
                                      <span>+¥{value.toFixed(2)}</span>
                                    </div>
                                  )
                              )}
                            </div>
                          )}

                          <div className="space-y-1">
                            <div>Lens Type: {item.selections.lensType}</div>
                            <div>Lens Package: {item.selections.lensPackage}</div>
                            <div>Submission Method: {item.selections.submissionMethod}</div>
                            <div>Usage: {item.selections.usage}</div>
                            {item.prescription.addPrism && (
                              <div>Add Prism: {item.selections.addPrism}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="col-span-2 flex items-center justify-center">
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors bg-yellow-200 hover:bg-yellow-300 rounded"
                        title="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Total */}
                    <div className="col-span-4 text-right">
                      <div className="text-lg font-medium text-gray-900">
                        ¥{(itemTotal * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex justify-end">
                <div className="w-80 space-y-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Estimated total</span>
                    <span>¥{calculateTotal()} CNY</span>
                  </div>
                  <p className="text-sm text-gray-500 text-right">
                    Taxes, discounts and shipping calculated at checkout
                  </p>
                  <button
                    onClick={onCheckout}
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Check out
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
