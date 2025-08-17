"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PlusCircle, Trash2, Save, XCircle, ArrowLeft, Pencil } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select" // Import Select components

type PrescriptionParameterType =
  | "SPH"
  | "CYL"
  | "AXIS"
  | "PD"
  | "Prism (Vertical)"
  | "Prism (Horizontal)"
  | "Prism (Base Fee)"
  | "Other"

interface PriceRange {
  id: string
  parameterType: PrescriptionParameterType // New field to specify the parameter type
  min: number | string // Allow string for input field
  max: number | string // Allow string for input field
  price: number | string // Allow string for input field
}

// Mock data for lens options (in a real app, this would come from a global state or API)
const mockLensOptions = [
  {
    id: "1",
    title: "Single Vision",
    description: "General use lenses for common prescriptions and seeing things from distance or nearly.",
    iconName: "Eye",
  },
  {
    id: "2",
    title: "Bifocal & Progressive",
    description: "One pair of glasses corrects vision at near, middle, and far distances.",
    iconName: "BookOpen",
  },
  { id: "3", title: "Reading", description: "General use lenses for near vision correction.", iconName: "Book" },
  { id: "4", title: "Non-Prescription", description: "Basic lenses with no vision correction.", iconName: "Glasses" },
  { id: "5", title: "Frame only", description: "Without any lenses", iconName: "Square" },
]

// Mock data for price ranges (in a real app, this would be fetched based on lensTypeId)
const mockPriceRanges: Record<string, PriceRange[]> = {
  "1": [
    { id: "sv1", parameterType: "SPH", min: -6.0, max: -0.25, price: 10 }, // Negative SPH range
    { id: "sv2", parameterType: "SPH", min: 0.25, max: 6.0, price: 15 }, // Positive SPH range
    { id: "sv3", parameterType: "CYL", min: 0.0, max: 2.0, price: 8 },
    { id: "sv4", parameterType: "PD", min: 50, max: 75, price: 5 },
    { id: "sv5", parameterType: "Prism (Base Fee)", min: 0, max: 0, price: 19 }, // Fixed base fee for prism
    { id: "sv6", parameterType: "Prism (Vertical)", min: 0.5, max: 2.0, price: 10 }, // Range for vertical prism value
    { id: "sv7", parameterType: "Prism (Horizontal)", min: 0.5, max: 2.0, price: 10 }, // Range for horizontal prism value
  ],
  "2": [
    { id: "bp1", parameterType: "SPH", min: -8.0, max: -0.25, price: 50 },
    { id: "bp2", parameterType: "SPH", min: 0.25, max: 8.0, price: 75 },
    { id: "bp3", parameterType: "CYL", min: 0.0, max: 3.0, price: 15 },
    { id: "bp4", parameterType: "Prism (Base Fee)", min: 0, max: 0, price: 25 },
  ],
  "3": [
    { id: "r1", parameterType: "SPH", min: 0.75, max: 2.0, price: 5 },
    { id: "r2", parameterType: "SPH", min: 2.25, max: 4.0, price: 12 },
    { id: "r3", parameterType: "Prism (Base Fee)", min: 0, max: 0, price: 15 },
  ],
}

export default function LensPricingPage() {
  const router = useRouter()
  const params = useParams()
  const lensTypeId = params.lensTypeId as string

  const [lensTypeTitle, setLensTypeTitle] = useState("Loading...")
  const [priceRanges, setPriceRanges] = useState<PriceRange[]>([])
  const [editingRangeId, setEditingRangeId] = useState<string | null>(null)
  const [currentEditingRange, setCurrentEditingRange] = useState<PriceRange | null>(null)

  const parameterTypes: PrescriptionParameterType[] = [
    "SPH",
    "CYL",
    "AXIS",
    "PD",
    "Prism (Vertical)",
    "Prism (Horizontal)",
    "Prism (Base Fee)",
    "Other",
  ]

  useEffect(() => {
    const lensOption = mockLensOptions.find((opt) => opt.id === lensTypeId)
    if (lensOption) {
      setLensTypeTitle(lensOption.title)
      // Load mock data for the specific lens type
      setPriceRanges(mockPriceRanges[lensTypeId] || [])
    } else {
      setLensTypeTitle("Unknown Lens Type")
      setPriceRanges([])
    }
  }, [lensTypeId])

  const handleEdit = (range: PriceRange) => {
    setEditingRangeId(range.id)
    setCurrentEditingRange({ ...range }) // Create a copy for editing
  }

  const handleSave = (id: string) => {
    if (currentEditingRange) {
      setPriceRanges((prevRanges) =>
        prevRanges.map((range) =>
          range.id === id
            ? {
                ...currentEditingRange,
                min: Number(currentEditingRange.min),
                max: Number(currentEditingRange.max),
                price: Number(currentEditingRange.price),
              }
            : range,
        ),
      )
    }
    setEditingRangeId(null)
    setCurrentEditingRange(null)
  }

  const handleCancel = () => {
    setEditingRangeId(null)
    setCurrentEditingRange(null)
  }

  const handleDelete = (id: string) => {
    setPriceRanges((prevRanges) => prevRanges.filter((range) => range.id !== id))
  }

  const handleAddRange = () => {
    const newId = String(Date.now())
    setPriceRanges((prevRanges) => [
      ...prevRanges,
      { id: newId, parameterType: "SPH", min: "", max: "", price: "" }, // Default to SPH for new range
    ])
    setEditingRangeId(newId) // Immediately put new row into edit mode
    setCurrentEditingRange({ id: newId, parameterType: "SPH", min: "", max: "", price: "" })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof PriceRange) => {
    if (currentEditingRange) {
      setCurrentEditingRange({
        ...currentEditingRange,
        [field]: e.target.value,
      })
    }
  }

  const handleParameterTypeChange = (value: string) => {
    if (currentEditingRange) {
      setCurrentEditingRange({
        ...currentEditingRange,
        parameterType: value as PrescriptionParameterType,
      })
    }
  }

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-4xl space-y-6">
        {" "}
        {/* Increased max-width for new column */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl font-bold">Manage Pricing for {lensTypeTitle}</h1>
          </div>
          <Button onClick={handleAddRange} className="flex items-center gap-2" aria-label="Add new price range">
            <PlusCircle className="h-4 w-4" />
            Add New Range
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Price Ranges</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">Parameter</TableHead> {/* New column */}
                  <TableHead className="w-[100px]">Min Value</TableHead>
                  <TableHead className="w-[100px]">Max Value</TableHead>
                  <TableHead className="w-[100px]">Price (CNY)</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {priceRanges.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-4">
                      {" "}
                      {/* Updated colspan */}
                      No price ranges defined. Click "Add New Range" to start.
                    </TableCell>
                  </TableRow>
                )}
                {priceRanges.map((range) => (
                  <TableRow key={range.id}>
                    <TableCell>
                      {editingRangeId === range.id ? (
                        <Select value={currentEditingRange?.parameterType} onValueChange={handleParameterTypeChange}>
                          <SelectTrigger className="w-[100px]">
                            <SelectValue placeholder="Select Parameter" />
                          </SelectTrigger>
                          <SelectContent>
                            {parameterTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        range.parameterType
                      )}
                    </TableCell>
                    <TableCell>
                      {editingRangeId === range.id ? (
                        <Input
                          type="number"
                          value={currentEditingRange?.min}
                          onChange={(e) => handleInputChange(e, "min")}
                          className="w-24"
                          aria-label={`Min value for ${range.parameterType} range ${range.id}`}
                        />
                      ) : (
                        range.min
                      )}
                    </TableCell>
                    <TableCell>
                      {editingRangeId === range.id ? (
                        <Input
                          type="number"
                          value={currentEditingRange?.max}
                          onChange={(e) => handleInputChange(e, "max")}
                          className="w-24"
                          aria-label={`Max value for ${range.parameterType} range ${range.id}`}
                        />
                      ) : (
                        range.max
                      )}
                    </TableCell>
                    <TableCell>
                      {editingRangeId === range.id ? (
                        <Input
                          type="number"
                          value={currentEditingRange?.price}
                          onChange={(e) => handleInputChange(e, "price")}
                          className="w-24"
                          aria-label={`Price for ${range.parameterType} range ${range.id}`}
                        />
                      ) : (
                        `CNY ${range.price}`
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {editingRangeId === range.id ? (
                        <div className="flex justify-end gap-2">
                          <Button onClick={() => handleSave(range.id)} size="sm" aria-label="Save range">
                            <Save className="h-4 w-4" />
                          </Button>
                          <Button onClick={handleCancel} size="sm" variant="outline" aria-label="Cancel editing">
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex justify-end gap-2">
                          <Button onClick={() => handleEdit(range)} size="sm" variant="outline" aria-label="Edit range">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(range.id)}
                            size="sm"
                            variant="destructive"
                            aria-label="Delete range"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
