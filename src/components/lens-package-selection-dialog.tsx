"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import type React from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { X, Pencil, Trash2, PlusCircle, Save, XCircle } from "lucide-react"; // Added necessary icons
import { getIconComponent, getIconNames } from "@/lib/icons";
import { useState } from "react";
import { cn } from "@/lib/utils"; // Import cn for conditional class names

interface LensPackageSelectionDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SelectionPackage {
  id: string;
  iconName: string;
  title: string;
  description: string;
  price: number | string;
  originalPrice?: number | string;
  isRecommended: boolean;
  color?: string; // Optional color for the icon background
  colors?: { class: string; tooltip?: string }[]; // Array of Tailwind color classes for swatches with optional tooltips
  badge?: string; // Optional badge text (e.g., "Basic tint")
}

// Mock data for the packages to be displayed in the selection dialog
const initialSelectionPackages: SelectionPackage[] = [
  {
    id: "sel1",
    iconName: "Gauge",
    title: "Standard Lenses",
    description: "Quality 1.5 index lenses with anti-scratch and anti-reflective coatings.",
    price: 6.95,
    isRecommended: false
  },
  {
    id: "sel2",
    iconName: "Sparkles",
    title: "Most Popular Lenses",
    description:
      "Quality 1.59 index lenses with UV-protective, anti-scratch, anti-reflective coatings.",
    price: 19.95,
    isRecommended: true
  },
  {
    id: "sel3",
    iconName: "ZoomIn",
    title: "Advanced Lenses",
    description:
      "Quality 1.6 index lenses with anti-scratch, anti-reflective, and water repellent coatings.",
    price: 99.95,
    originalPrice: 120.0,
    isRecommended: false
  }
];

// Icon wrapper component (re-used from lens-usage-admin.tsx)
const IconWrapper = ({ iconName, className }: { iconName: string; className?: string }) => {
  const IconComponent = getIconComponent(iconName);

  if (!IconComponent) {
    return (
      <div
        className={`h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs ${className}`}
      >
        ?
      </div>
    );
  }

  return <IconComponent className={className} />;
};

export default function LensPackageSelectionDialog({
  isOpen,
  onClose
}: LensPackageSelectionDialogProps) {
  const [selectionPackages, setSelectionPackages] =
    useState<SelectionPackage[]>(initialSelectionPackages);
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [currentEditingPackage, setCurrentEditingPackage] = useState<SelectionPackage | null>(null);
  const [isIconDialogOpen, setIsIconDialogOpen] = useState<boolean>(false);
  const [currentEditingIconPackageId, setCurrentEditingIconPackageId] = useState<string | null>(
    null
  );

  const handleEdit = (pkg: SelectionPackage) => {
    setEditingPackageId(pkg.id);
    setCurrentEditingPackage({ ...pkg });
  };

  const handleSave = (id: string) => {
    if (currentEditingPackage) {
      setSelectionPackages((prevPackages) =>
        prevPackages.map((pkg) =>
          pkg.id === id
            ? {
                ...currentEditingPackage,
                price: Number(currentEditingPackage.price),
                originalPrice: currentEditingPackage.originalPrice
                  ? Number(currentEditingPackage.originalPrice)
                  : undefined,
                colors: Array.isArray(currentEditingPackage.colors)
                  ? currentEditingPackage.colors
                  : currentEditingPackage.colors
                      ?.toString()
                      .split(",")
                      .map((c) => ({ class: c.trim() })) || []
              }
            : pkg
        )
      );
    }
    setEditingPackageId(null);
    setCurrentEditingPackage(null);
  };

  const handleCancel = () => {
    setEditingPackageId(null);
    setCurrentEditingPackage(null);
  };

  const handleDelete = (id: string) => {
    setSelectionPackages((prevPackages) => prevPackages.filter((pkg) => pkg.id !== id));
  };

  const handleAddPackage = () => {
    const newId = String(Date.now());
    setSelectionPackages((prevPackages) => [
      ...prevPackages,
      {
        id: newId,
        iconName: "Package",
        title: "New Selection Package",
        description: "Description for new selection package.",
        price: "",
        originalPrice: "",
        isRecommended: false,
        color: "bg-gray-200",
        colors: [],
        badge: ""
      }
    ]);
    setEditingPackageId(newId);
    setCurrentEditingPackage({
      id: newId,
      iconName: "Package",
      title: "New Selection Package",
      description: "Description for new selection package.",
      price: "",
      originalPrice: "",
      isRecommended: false,
      color: "bg-gray-200",
      colors: [],
      badge: ""
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof SelectionPackage
  ) => {
    if (currentEditingPackage) {
      if (field === "colors") {
        setCurrentEditingPackage({
          ...currentEditingPackage,
          colors: e.target.value.split(",").map((c) => ({ class: c.trim() }))
        });
      } else {
        setCurrentEditingPackage({
          ...currentEditingPackage,
          [field]: e.target.value
        });
      }
    }
  };

  const handleToggleRecommended = (checked: boolean) => {
    if (currentEditingPackage) {
      setCurrentEditingPackage({
        ...currentEditingPackage,
        isRecommended: checked
      });
    }
  };

  const handleIconChange = (packageId: string, newIconName: string) => {
    // Update the icon in the main list
    setSelectionPackages((prevPackages) =>
      prevPackages.map((pkg) => (pkg.id === packageId ? { ...pkg, iconName: newIconName } : pkg))
    );

    // Also update in editing state if currently editing
    if (currentEditingPackage && currentEditingPackage.id === packageId) {
      setCurrentEditingPackage({
        ...currentEditingPackage,
        iconName: newIconName
      });
    }

    setIsIconDialogOpen(false);
    setCurrentEditingIconPackageId(null);
  };

  const openIconDialog = (packageId: string) => {
    setCurrentEditingIconPackageId(packageId);
    setIsIconDialogOpen(true);
  };

  const closeIconDialog = () => {
    setIsIconDialogOpen(false);
    setCurrentEditingIconPackageId(null);
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Choose your lens package</h1>
            <p className="sr-only">Select a lens package from the list below.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleAddPackage}
              className="flex items-center gap-2"
              aria-label="Add new selection package"
            >
              <PlusCircle className="h-4 w-4" />
              Add New Package
            </Button>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        {" "}
        {/* Added max-height and overflow */}
        <TooltipProvider>
          {selectionPackages.map((pkg) => {
            const isEditing = editingPackageId === pkg.id;
            return (
              <Card key={pkg.id} className="w-full">
                <CardContent className="flex flex-col p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={cn("relative p-2 rounded-md", pkg.color || "bg-muted")}>
                        <IconWrapper
                          iconName={
                            isEditing ? currentEditingPackage?.iconName || "Package" : pkg.iconName
                          }
                          className={cn("h-6 w-6", pkg.color ? "text-white" : "text-foreground")}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border shadow-sm"
                          onClick={() => openIconDialog(pkg.id)}
                          aria-label={`Edit icon for ${pkg.title}`}
                        >
                          <Pencil className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex-1">
                        {isEditing ? (
                          <Input
                            value={currentEditingPackage?.title}
                            onChange={(e) => handleInputChange(e, "title")}
                            className="text-base font-semibold"
                            aria-label="Package title"
                          />
                        ) : (
                          <CardTitle className="text-base font-semibold">{pkg.title}</CardTitle>
                        )}
                        {isEditing ? (
                          <Textarea
                            value={currentEditingPackage?.description}
                            onChange={(e) => handleInputChange(e, "description")}
                            className="text-sm text-muted-foreground mt-1"
                            rows={2}
                            aria-label={`Edit description for ${pkg.title}`}
                          />
                        ) : (
                          <CardDescription className="text-sm text-muted-foreground mt-1">
                            {pkg.description}
                          </CardDescription>
                        )}
                        {isEditing ? (
                          <Input
                            value={
                              currentEditingPackage?.colors?.map((c) => c.class).join(", ") || ""
                            }
                            onChange={(e) => handleInputChange(e, "colors")}
                            className="mt-2 w-full"
                            placeholder="Swatch Colors (comma-separated Tailwind classes)"
                            aria-label={`Swatch colors for ${pkg.title}`}
                          />
                        ) : (
                          pkg.colors &&
                          pkg.colors.length > 0 && (
                            <div className="flex gap-2 mt-2">
                              {pkg.colors.map((color, index) => (
                                <Tooltip key={index}>
                                  <TooltipTrigger asChild>
                                    <div
                                      className={cn(
                                        "h-6 w-6 rounded-full border border-gray-300 cursor-pointer",
                                        color.class
                                      )}
                                      aria-label={color.tooltip || `Color swatch ${index + 1}`}
                                    />
                                  </TooltipTrigger>
                                  {color.tooltip && (
                                    <TooltipContent>{color.tooltip}</TooltipContent>
                                  )}
                                </Tooltip>
                              ))}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {pkg.badge && !isEditing && (
                        <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                          {pkg.badge}
                        </span>
                      )}
                      {isEditing ? (
                        <>
                          <Input
                            type="number"
                            value={currentEditingPackage?.price}
                            onChange={(e) => handleInputChange(e, "price")}
                            className="w-24 text-right"
                            placeholder="Price"
                            aria-label={`Price for ${pkg.title}`}
                          />
                          <Input
                            type="number"
                            value={currentEditingPackage?.originalPrice}
                            onChange={(e) => handleInputChange(e, "originalPrice")}
                            className="w-24 text-right"
                            placeholder="Original Price (Optional)"
                            aria-label={`Original price for ${pkg.title}`}
                          />
                          <Input
                            value={currentEditingPackage?.color}
                            onChange={(e) => handleInputChange(e, "color")}
                            className="w-24"
                            placeholder="Icon Color (e.g., bg-gray-700)"
                            aria-label={`Icon color for ${pkg.title}`}
                          />
                          <Input
                            value={currentEditingPackage?.badge || ""}
                            onChange={(e) => handleInputChange(e, "badge")}
                            className="w-24"
                            placeholder="Badge Text (Optional)"
                            aria-label={`Badge text for ${pkg.title}`}
                          />
                        </>
                      ) : (
                        <div className="flex flex-col items-end">
                          {pkg.originalPrice && Number(pkg.originalPrice) !== Number(pkg.price) && (
                            <span className="text-sm text-muted-foreground line-through">
                              CNY {Number(pkg.originalPrice).toFixed(2)}
                            </span>
                          )}
                          <span className="font-semibold text-base">
                            CNY {Number(pkg.price).toFixed(2)}
                          </span>
                        </div>
                      )}
                      {isEditing ? (
                        <div className="flex items-center space-x-2">
                          <Switch
                            id={`recommended-toggle-${pkg.id}`}
                            checked={currentEditingPackage?.isRecommended}
                            onCheckedChange={handleToggleRecommended}
                            aria-label={`Toggle recommended status for ${pkg.title}`}
                          />
                          <Label htmlFor={`recommended-toggle-${pkg.id}`}>Recommended</Label>
                        </div>
                      ) : (
                        pkg.isRecommended && (
                          <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                            Recommended to you
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 mt-4">
                    {isEditing ? (
                      <>
                        <Button
                          onClick={() => handleSave(pkg.id)}
                          size="sm"
                          aria-label="Save changes"
                        >
                          <Save className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={handleCancel}
                          size="sm"
                          variant="outline"
                          aria-label="Cancel editing"
                        >
                          <XCircle className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <Button
                        onClick={() => handleEdit(pkg)}
                        size="sm"
                        variant="outline"
                        aria-label="Edit lens package"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      onClick={() => handleDelete(pkg.id)}
                      size="sm"
                      variant="destructive"
                      aria-label="Delete lens package"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TooltipProvider>
      </div>

      {/* Icon Selection Dialog (re-used) */}
      <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Choose an icon</DialogTitle>
            <DialogDescription>
              Select a new icon for "
              {currentEditingIconPackageId
                ? selectionPackages.find((opt) => opt.id === currentEditingIconPackageId)?.title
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
                onClick={() =>
                  currentEditingIconPackageId &&
                  handleIconChange(currentEditingIconPackageId, iconName)
                }
                aria-label={`Select ${iconName} icon`}
                title={iconName}
              >
                <IconWrapper iconName={iconName} className="h-6 w-6" />
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
