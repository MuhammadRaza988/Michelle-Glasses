"use client";
import { Button } from "@/components/ui/button";
import type React from "react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { PlusCircle, Trash2, Save, XCircle, ArrowLeft, Pencil, Package } from "lucide-react"; // Added Package import
import { getIconComponent, getIconNames } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import LensPackageSelectionDialog from "@/components/lens-package-selection-dialog"; // Import the new dialog component

interface LensPackage {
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

// Mock data for lens subtypes (to get parent title)
const mockLensSubtypes = {
  np1: {
    id: "np1",
    iconName: "Circle",
    title: "Clear",
    description: "Traditional, transparent lenses perfect for everyday use.",
    isFree: true
  },
  np2: {
    id: "np2",
    iconName: "CloudSun",
    title: "Blue Light Filtering",
    description:
      "Lenses that filter blue-violet light from sun and some digital screens to help preserve your visual comfort.",
    isFree: true
  },
  np3: {
    id: "np3",
    iconName: "ArrowRightLeft",
    title: "Transitions",
    description: "Transitions and other lenses that darken when exposed to direct sunlight.",
    isFree: false
  },
  np4: {
    id: "np4",
    iconName: "Sun",
    title: "Sun",
    description: "Add polarized lenses, tints, or coatings to turn regular frames into sunglasses.",
    isFree: true
  }
};

// Corrected mock data for lens packages (now includes Sun packages)
const mockLensPackages: Record<string, LensPackage[]> = {
  np1: [
    {
      id: "pkg1",
      iconName: "Gauge",
      title: "Standard Lenses",
      description: "Quality 1.5 index lenses with anti-scratch and anti-reflective coatings.",
      price: 6.95,
      isRecommended: false
    },
    {
      id: "pkg2",
      iconName: "Sparkles",
      title: "Most Popular Lenses",
      description:
        "Quality 1.59 index lenses with UV-protective, anti-scratch, anti-reflective coatings.",
      price: 19.95,
      isRecommended: true
    }
  ],
  np2: [
    {
      id: "blf1",
      iconName: "CloudSun",
      title: "Blue Standard",
      description:
        "Everyday protection with special technology that reduces exposure to blue-violet light.",
      price: 22.95,
      isRecommended: false
    },
    {
      id: "blf2",
      iconName: "Sparkles",
      title: "Blue Plus",
      description:
        "Our most advanced blue-violet light filtering lens, with premium anti-glare coating for day and night protection anywhere.",
      price: 49.95,
      isRecommended: true
    }
  ],
  np3: [
    {
      id: "tr1",
      iconName: "Circle",
      title: "Gray outdoors & clear indoors",
      description: "太阳下是灰色的", // Chinese description
      price: 97.0,
      originalPrice: 199.0,
      isRecommended: false,
      color: "bg-gray-700" // Tailwind class for gray
    },
    {
      id: "tr2",
      iconName: "Circle",
      title: "Brown outdoors & clear indoors",
      description: "太阳下是棕色的", // Chinese description
      price: 98.0,
      originalPrice: 199.0,
      isRecommended: false,
      color: "bg-amber-800" // Tailwind class for brown
    },
    {
      id: "tr3",
      iconName: "Circle",
      title: "Amber outdoors & clear indoors",
      description: "太阳下是Amber", // Chinese description
      price: 99.0,
      originalPrice: 199.0,
      isRecommended: false,
      color: "bg-orange-500" // Tailwind class for amber
    }
  ],
  np4: [
    // Sun packages data moved here
    {
      id: "sun1",
      iconName: "Sun",
      title: "Basic",
      description: "Choose from these classic colors to make your own sunglasses.",
      price: 4.95,
      isRecommended: false,
      colors: [{ class: "bg-gray-700" }, { class: "bg-amber-800" }, { class: "bg-orange-500" }]
    },
    {
      id: "sun2",
      iconName: "Sun",
      title: "Polarized",
      description:
        "Polarized lenses reduce extra bright light glares and hazy vision. An option that offers superior clarity and eye protection.",
      price: 59.0,
      isRecommended: false,
      colors: [
        { class: "bg-gray-700", tooltip: "Gray tint" },
        { class: "bg-amber-800", tooltip: "Brown tint" },
        { class: "bg-orange-500", tooltip: "Amber tint" }
      ],
      badge: "Basic tint"
    },
    {
      id: "sun3",
      iconName: "Sun",
      title: "Mirrored",
      description: "Add flash to your style with mirrored lenses.",
      price: 29.0,
      isRecommended: false,
      colors: [
        { class: "bg-gray-300" },
        { class: "bg-orange-400" },
        { class: "bg-blue-500" },
        { class: "bg-purple-400" },
        { class: "bg-green-500" }
      ]
    },
    {
      id: "sun4",
      iconName: "Sun",
      title: "Gradient",
      description:
        "Combine fashion with function with trendy gradient lenses that go from dark on the top to light on the bottom.",
      price: 9.95,
      isRecommended: false,
      colors: [
        { class: "bg-gray-700" },
        { class: "bg-amber-800" },
        { class: "bg-green-500" },
        { class: "bg-purple-500" },
        { class: "bg-blue-500" }
      ]
    }
  ]
};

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

export default function LensPackagesPage() {
  const router = useRouter();
  const params = useParams();
  const lensSubtypeId = params.lensSubtypeId as string;

  const [parentSubtypeTitle, setParentSubtypeTitle] = useState("Loading...");
  const [lensPackages, setLensPackages] = useState<LensPackage[]>([]);
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [currentEditingPackage, setCurrentEditingPackage] = useState<LensPackage | null>(null);
  const [isIconDialogOpen, setIsIconDialogOpen] = useState<boolean>(false);
  const [currentEditingIconPackageId, setCurrentEditingIconPackageId] = useState<string | null>(
    null
  );
  const [isSubPackageDialogOpen, setIsSubPackageDialogOpen] = useState<boolean>(false); // New state for sub-package dialog

  useEffect(() => {
    const parentSubtype = mockLensSubtypes[lensSubtypeId as keyof typeof mockLensSubtypes];
    if (parentSubtype) {
      setParentSubtypeTitle(parentSubtype.title);
      setLensPackages(mockLensPackages[lensSubtypeId] || []);
    } else {
      setParentSubtypeTitle("Unknown Lens Subtype");
      setLensPackages([]);
    }
  }, [lensSubtypeId]);

  const handleEdit = (pkg: LensPackage) => {
    setEditingPackageId(pkg.id);
    setCurrentEditingPackage({ ...pkg });
  };

  const handleSave = (id: string) => {
    if (currentEditingPackage) {
      setLensPackages((prevPackages) =>
        prevPackages.map((pkg) =>
          pkg.id === id
            ? {
                ...currentEditingPackage,
                price: Number(currentEditingPackage.price),
                originalPrice: currentEditingPackage.originalPrice
                  ? Number(currentEditingPackage.originalPrice)
                  : undefined,
                // Ensure colors are parsed correctly if edited as string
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
    setLensPackages((prevPackages) => prevPackages.filter((pkg) => pkg.id !== id));
  };

  const handleAddPackage = () => {
    const newId = String(Date.now());
    setLensPackages((prevPackages) => [
      ...prevPackages,
      {
        id: newId,
        iconName: "Package",
        title: "New Lens Package",
        description: "Description for new lens package.",
        price: "",
        originalPrice: "", // Default for new package
        isRecommended: false,
        color: "bg-gray-200", // Default color
        colors: [], // Default empty colors
        badge: "" // Default empty badge
      }
    ]);
    setEditingPackageId(newId);
    setCurrentEditingPackage({
      id: newId,
      iconName: "Package",
      title: "New Lens Package",
      description: "Description for new lens package.",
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
    field: keyof LensPackage
  ) => {
    if (currentEditingPackage) {
      if (field === "colors") {
        // Special handling for colors input: convert comma-separated string to array of objects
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
    setLensPackages((prevPackages) =>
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

  const handleOpenSubPackageDialog = () => {
    router.push(`/admin/lens-packages/selection/${lensSubtypeId}`);
  };

  const handleCloseSubPackageDialog = () => {
    setIsSubPackageDialogOpen(false);
  };

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl font-bold">Manage {parentSubtypeTitle} Lens Packages</h1>
          </div>
          <Button
            onClick={handleAddPackage}
            className="flex items-center gap-2"
            aria-label="Add new lens package"
          >
            <PlusCircle className="h-4 w-4" />
            Add New Lens Package
          </Button>
        </div>

        {lensPackages.length === 0 && (
          <Card>
            <CardContent className="text-center text-muted-foreground py-8">
              No lens packages defined. Click "Add New Package" to start.
            </CardContent>
          </Card>
        )}

        <TooltipProvider>
          {lensPackages.map((pkg) => {
            const isEditing = editingPackageId === pkg.id;

            return (
              <Card key={pkg.id} className="w-full">
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-4">
                    <div className={cn("relative p-2 rounded-md", pkg.color || "bg-muted")}>
                      <IconWrapper
                        iconName={
                          isEditing ? currentEditingPackage?.iconName || "Package" : pkg.iconName
                        }
                        className={cn("h-8 w-8", pkg.color ? "text-white" : "text-foreground")}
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
                          className="text-lg font-semibold"
                          aria-label="Package title"
                        />
                      ) : (
                        <CardTitle className="text-lg font-semibold">{pkg.title}</CardTitle>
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
                                {color.tooltip && <TooltipContent>{color.tooltip}</TooltipContent>}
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
                        <span className="font-semibold text-lg">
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
                    <div className="flex gap-2 mt-2">
                      {/* New Package icon button - conditionally rendered */}
                      {(lensSubtypeId === "np3" || lensSubtypeId === "np4") && (
                        <Button
                          onClick={handleOpenSubPackageDialog}
                          size="sm"
                          variant="outline"
                          aria-label={`Choose sub-package for ${pkg.title}`}
                        >
                          <Package className="h-4 w-4" />
                        </Button>
                      )}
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
                  </div>
                </CardHeader>
                {/* CardContent is now mostly integrated into CardHeader for display purposes */}
              </Card>
            );
          })}
        </TooltipProvider>

        {/* Icon Selection Dialog (re-used) */}
        <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Choose an icon</DialogTitle>
              <DialogDescription>
                Select a new icon for "
                {currentEditingIconPackageId
                  ? lensPackages.find((opt) => opt.id === currentEditingIconPackageId)?.title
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

        {/* Lens Package Selection Dialog */}
      </div>
    </div>
  );
}
