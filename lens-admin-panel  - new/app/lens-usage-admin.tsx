"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Pencil, Trash2, PlusCircle, DollarSign, Settings, Package, Eye, BookOpen, Book, Glasses, Square } from "lucide-react"
import { getIconComponent, getIconNames } from "@/lib/icons"

interface LensOption {
  id: string
  title: string
  description: string
  iconName: string
  isActive?: boolean
  sortOrder?: number
}

// Icon wrapper component to handle loading states
const IconWrapper = ({ iconName, className }: { iconName: string; className?: string }) => {
  const IconComponent = getIconComponent(iconName)

  if (!IconComponent) {
    return <div className={`h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs ${className}`}>?</div>
  }

  return <IconComponent className={className} />
}

export default function LensUsageAdmin() {
  const router = useRouter()

  const [lensOptions, setLensOptions] = useState<LensOption[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState<string>("")
  const [editingDescription, setEditingDescription] = useState<string>("")
  const [isIconDialogOpen, setIsIconDialogOpen] = useState<boolean>(false)
  const [currentEditingIconId, setCurrentEditingIconId] = useState<string | null>(null)

  // Fetch lens types from database
  const fetchLensTypes = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/lens-types')
      if (!response.ok) {
        throw new Error('Failed to fetch lens types')
      }
      const data = await response.json()
      setLensOptions(data)
    } catch (error) {
      console.error('Error fetching lens types:', error)
      // Fallback to default data if API fails
      setLensOptions([
        {
          id: "single-vision",
          title: "Single Vision",
          description: "General use lenses for common prescriptions and seeing things from distance or nearly.",
          iconName: "Eye",
        },
        {
          id: "bifocal-progressive",
          title: "Bifocal & Progressive",
          description: "One pair of glasses corrects vision at near, middle, and far distances.",
          iconName: "BookOpen",
        },
        { id: "reading", title: "Reading", description: "General use lenses for near vision correction.", iconName: "Book" },
        { id: "non-prescription", title: "Non-Prescription", description: "Basic lenses with no vision correction.", iconName: "Glasses" },
        { id: "frame-only", title: "Frame only", description: "Without any lenses", iconName: "Square" },
      ])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLensTypes()
  }, [])

  const handleEdit = (option: LensOption) => {
    setEditingId(option.id)
    setEditingTitle(option.title)
    setEditingDescription(option.description)
  }

  const handleSave = async (id: string) => {
    try {
      // Update in database
      const response = await fetch(`/api/lens-types/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: editingTitle,
          description: editingDescription,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to update lens type')
      }

      // Update local state
      setLensOptions((prevOptions) =>
        prevOptions.map((option) =>
          option.id === id ? { ...option, title: editingTitle, description: editingDescription } : option,
        ),
      )
      setEditingId(null)
    } catch (error) {
      console.error('Error updating lens type:', error)
      alert('Failed to update lens type. Please try again.')
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditingTitle("")
    setEditingDescription("")
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this lens type?')) {
      return
    }

    try {
      // Delete from database
      const response = await fetch(`/api/lens-types/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete lens type')
      }

      // Update local state
      setLensOptions((prevOptions) => prevOptions.filter((option) => option.id !== id))
    } catch (error) {
      console.error('Error deleting lens type:', error)
      alert('Failed to delete lens type. Please try again.')
    }
  }

  const handleAddLens = async () => {
    try {
      // Create in database
      const response = await fetch('/api/lens-types', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: "New Lens Type",
          description: "Description for new lens type.",
          iconName: "PlusCircle",
          sortOrder: lensOptions.length
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create lens type')
      }

      const newLensType = await response.json()
      
      // Update local state
      setLensOptions((prevOptions) => [...prevOptions, newLensType])
      
      // Start editing the new lens type
      setEditingId(newLensType.id)
      setEditingTitle(newLensType.title)
      setEditingDescription(newLensType.description)
    } catch (error) {
      console.error('Error creating lens type:', error)
      alert('Failed to create lens type. Please try again.')
    }
  }

  const handleIconChange = async (optionId: string, newIconName: string) => {
    try {
      // Update icon in database
      const response = await fetch(`/api/lens-types/${optionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          iconName: newIconName,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to update icon')
      }

      // Update local state
      setLensOptions((prevOptions) =>
        prevOptions.map((option) => (option.id === optionId ? { ...option, iconName: newIconName } : option)),
      )
      setIsIconDialogOpen(false)
      setCurrentEditingIconId(null)
    } catch (error) {
      console.error('Error updating icon:', error)
      alert('Failed to update icon. Please try again.')
    }
  }

  const openIconDialog = (optionId: string) => {
    setCurrentEditingIconId(optionId)
    setIsIconDialogOpen(true)
  }

  const closeIconDialog = () => {
    setIsIconDialogOpen(false)
    setCurrentEditingIconId(null)
  }

  // Lens types that should have pricing configuration
  const pricingLensTypes = ["single-vision", "bifocal-progressive", "reading"]
  // Lens types that should have sub-option configuration
  const subOptionLensTypes = ["single-vision", "bifocal-progressive", "reading", "non-prescription"]

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading lens configurations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Admin Panel: Manage Lens Usage</h1>
          <Button onClick={handleAddLens} className="flex items-center gap-2" aria-label="Add new lens type">
            <PlusCircle className="h-4 w-4" />
            Add New Lens Type
          </Button>
        </div>

        {lensOptions.map((option) => {
          const isEditing = editingId === option.id
          const hasPricing = pricingLensTypes.includes(option.id)
          const hasSubOptions = subOptionLensTypes.includes(option.id)

          return (
            <Card key={option.id} className="w-full">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="flex items-center gap-4">
                  <div className="relative p-2 rounded-md bg-muted">
                    <IconWrapper
                      iconName={isEditing ? currentEditingIconId === option.id ? "Package" : option.iconName : option.iconName}
                      className="h-8 w-8"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border shadow-sm"
                      onClick={() => openIconDialog(option.id)}
                      aria-label={`Edit icon for ${option.title}`}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    {isEditing ? (
                      <Input
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        className="text-lg font-semibold"
                        aria-label="Lens type title"
                      />
                    ) : (
                      <CardTitle className="text-lg font-semibold">{option.title}</CardTitle>
                    )}
                    {isEditing ? (
                      <Textarea
                        value={editingDescription}
                        onChange={(e) => setEditingDescription(e.target.value)}
                        className="text-sm text-muted-foreground mt-1"
                        rows={2}
                        aria-label={`Edit description for ${option.title}`}
                      />
                    ) : (
                      <CardDescription className="text-sm text-muted-foreground mt-1">
                        {option.description}
                      </CardDescription>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {isEditing ? (
                    <>
                      <Button onClick={() => handleSave(option.id)} size="sm" aria-label="Save changes">
                        Save
                      </Button>
                      <Button onClick={handleCancel} size="sm" variant="outline" aria-label="Cancel editing">
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => handleEdit(option)}
                      size="sm"
                      variant="outline"
                      aria-label="Edit lens type"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    onClick={() => handleDelete(option.id)}
                    size="sm"
                    variant="destructive"
                    aria-label="Delete lens type"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex gap-2">
                {hasPricing && (
                  <Button
                    onClick={() => router.push(`/admin/lens-pricing/${option.id}`)}
                    size="sm"
                    variant="outline"
                    className="flex items-center gap-2"
                    aria-label={`Configure pricing for ${option.title}`}
                  >
                    <DollarSign className="h-4 w-4" />
                    Pricing
                  </Button>
                )}
                {hasSubOptions && (
                  <Button
                    onClick={() => router.push(`/admin/lens-subtypes/${option.id}`)}
                    size="sm"
                    variant="outline"
                    className="flex items-center gap-2"
                    aria-label={`Configure subtypes for ${option.title}`}
                  >
                    <Settings className="h-4 w-4" />
                    Subtypes
                  </Button>
                )}
                {hasSubOptions && (
                  <Button
                    onClick={() => router.push(`/admin/lens-packages/${option.id}`)}
                    size="sm"
                    variant="outline"
                    className="flex items-center gap-2"
                    aria-label={`Manage lens packages for ${option.title}`}
                  >
                    <Package className="h-4 w-4" />
                    Packages
                  </Button>
                )}
              </CardContent>
            </Card>
          )
        })}

        {/* Icon Selection Dialog */}
        <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Choose an icon</DialogTitle>
              <DialogDescription>
                Select a new icon for "
                {currentEditingIconId
                  ? lensOptions.find((opt) => opt.id === currentEditingIconId)?.title
                  : ""}
                "
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-6 gap-3 py-4 max-h-[400px] overflow-y-auto">
              {getIconNames().map((iconName) => (
                <Button
                  key={iconName}
                  variant="outline"
                  size="icon"
                  className="h-14 w-14 flex items-center justify-center bg-transparent hover:bg-muted"
                  onClick={() => currentEditingIconId && handleIconChange(currentEditingIconId, iconName)}
                  aria-label={`Select ${iconName} icon`}
                  title={iconName}
                >
                  <IconWrapper iconName={iconName} className="h-6 w-6" />
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {/* Additional Admin Functions Section */}
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-xl">Advanced Admin Functions</CardTitle>
            <CardDescription>
              Manage comprehensive lens configurations, pricing rules, and package management
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => router.push('/admin/lens-pricing')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center gap-2"
              >
                <DollarSign className="h-6 w-6" />
                <span>Global Pricing Rules</span>
              </Button>
              
              <Button
                onClick={() => router.push('/admin/lens-subtypes')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center gap-2"
              >
                <Settings className="h-6 w-6" />
                <span>Lens Subtypes</span>
              </Button>
              
              <Button
                onClick={() => router.push('/admin/lens-packages')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center gap-2"
              >
                <Package className="h-6 w-6" />
                <span>Lens Packages</span>
              </Button>
              
              <Button
                onClick={() => router.push('/admin/dashboard')}
                variant="outline"
                className="h-20 flex flex-col items-center justify-center gap-2"
              >
                <Eye className="h-6 w-6" />
                <span>Dashboard Overview</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
