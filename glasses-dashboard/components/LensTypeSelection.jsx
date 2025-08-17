"use client"

import { useState } from "react"
import { ArrowLeft, X, Sun, Lightbulb } from "lucide-react"
import LensPackageSelection from "./LensPackageSelection"
import BlueLightPackageSelection from "./BlueLightPackageSelection"
import TransitionsPackageSelection from "./TransitionsPackageSelection"
import SunPackageSelection from "./SunPackageSelection"

const LensTypeSelection = ({ onBack, lensType, submissionMethod, prismCost = 0, prescriptionData, onAddToCart }) => {
  const [selectedLensOption, setSelectedLensOption] = useState("blue-light")
  const [currentView, setCurrentView] = useState("lens-selection")

  const lensOptions = [
    {
      id: "clear",
      title: "Clear",
      description: "Traditional, transparent lenses perfect for everyday use.",
      price: "FREE",
      icon: null,
      badge: null,
    },
    {
      id: "blue-light",
      title: "Blue Light Filtering",
      description:
        "Lenses that filter blue-violet light from sun and some digital screens to help preserve your visual comfort.",
      price: "FREE",
      icon: <Lightbulb className="w-5 h-5 text-blue-500" />,
      badge: "Recommended to you",
    },
    {
      id: "transitions",
      title: "Transitions",
      description: "Transitions and other lenses that darken when exposed to direct sunlight.",
      price: null,
      icon: (
        <div className="w-5 h-5 bg-gradient-to-r from-gray-300 to-gray-600 rounded-full flex items-center justify-center">
          <div className="w-2 h-2 bg-white rounded-full"></div>
        </div>
      ),
      badge: null,
    },
    {
      id: "sun",
      title: "Sun",
      description: "Add polarized lenses, tints, or coatings to turn regular frames into sunglasses.",
      price: "FREE",
      icon: <Sun className="w-5 h-5 text-gray-600" />,
      badge: null,
    },
  ]

  const handleLensOptionClick = (optionId) => {
    setSelectedLensOption(optionId)
    if (optionId === "clear") {
      setCurrentView("lens-package-selection")
    } else if (optionId === "blue-light") {
      setCurrentView("blue-light-package-selection")
    } else if (optionId === "transitions") {
      setCurrentView("transitions-package-selection")
    } else if (optionId === "sun") {
      setCurrentView("sun-package-selection")
    }
    // For now, only "clear", "blue-light", and "transitions" navigate to package selection
    // Other options can be implemented later
  }

  if (currentView === "lens-package-selection") {
    return (
      <LensPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        selectedLensOption={selectedLensOption}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    )
  }

  if (currentView === "blue-light-package-selection") {
    return (
      <BlueLightPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    )
  }

  if (currentView === "transitions-package-selection") {
    return (
      <TransitionsPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    )
  }

  if (currentView === "sun-package-selection") {
    return (
      <SunPackageSelection
        onBack={() => setCurrentView("lens-selection")}
        lensType={lensType}
        submissionMethod={submissionMethod}
        prismCost={prismCost}
        prescriptionData={prescriptionData}
        onAddToCart={onAddToCart}
      />
    )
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
          <div className="flex justify-between items-center mb-2">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Michel - Logical jump demo</h3>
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
            <div className="mb-4">
              <span className="text-sm text-blue-600">• Add Prism</span>
              <span className="text-sm text-gray-900 ml-16">CNY {prismCost.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center pt-4 border-t border-gray-200">
            <span className="text-lg font-semibold text-gray-900">Grand total</span>
            <span className="text-lg font-semibold text-gray-900">CNY {(39 + prismCost).toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Right Panel - Lens Type Selection */}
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
          <h2 className="text-xl font-semibold text-gray-900">Choose your lens type</h2>
        </div>

        {/* Lens Options */}
        <div className="flex-1 px-8 space-y-3">
          {lensOptions.map((option) => (
            <div
              key={option.id}
              className={`relative p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
                selectedLensOption === option.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300"
              }`}
              onClick={() => handleLensOptionClick(option.id)}
            >
              {/* Badge */}
              {option.badge && (
                <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  {option.badge}
                </div>
              )}

              <div className="flex items-start space-x-3">
                {/* Radio Button */}
                <div className="flex-shrink-0 mt-1">
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedLensOption === option.id ? "border-blue-500 bg-blue-500" : "border-gray-300 bg-white"
                    }`}
                  >
                    {selectedLensOption === option.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                </div>

                {/* Icon */}
                {option.icon && <div className="flex-shrink-0 mt-1">{option.icon}</div>}

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-medium text-gray-900">{option.title}</h3>
                    {option.price && <span className="text-sm font-medium text-gray-900">{option.price}</span>}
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
              <div className="text-2xl font-bold text-gray-900">{(39 + prismCost).toFixed(2)}</div>
            </div>
          </div>

          {/* Next Button */}
          <button className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default LensTypeSelection
