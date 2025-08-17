"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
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
import { ArrowLeft, Save, XCircle, Pencil } from "lucide-react";
import { getIconComponent, getIconNames } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface LensPackage {
  id: string;
  iconName: string;
  title: string;
  description: string;
  price: number | string;
  originalPrice?: number | string;
  isRecommended: boolean;
  color?: string;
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

// Mock data for lens packages (in a real app, this would be fetched based on lensSubtypeId)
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

export default function LensPackageDetailPage() {
  const router = useRouter();
  const params = useParams();
  const lensSubtypeId = params.lensSubtypeId as string;
  const packageId = params.packageId as string;

  const [parentSubtypeTitle, setParentSubtypeTitle] = useState("Loading...");
  const [pkg, setPkg] = useState<LensPackage | null>(null);
  const [editingPkg, setEditingPkg] = useState<LensPackage | null>(null);
  const [isIconDialogOpen, setIsIconDialogOpen] = useState<boolean>(false);

  useEffect(() => {
    const parentSubtype = mockLensSubtypes[lensSubtypeId as keyof typeof mockLensSubtypes];
    if (parentSubtype) {
      setParentSubtypeTitle(parentSubtype.title);
    } else {
      setParentSubtypeTitle("Unknown Lens Subtype");
    }

    const subtypePackages = mockLensPackages[lensSubtypeId];
    if (subtypePackages) {
      const foundPkg = subtypePackages.find((p) => p.id === packageId);
      if (foundPkg) {
        setPkg(foundPkg);
        setEditingPkg({ ...foundPkg }); // Initialize editing state with a copy
      } else {
        setPkg(null);
        setEditingPkg(null);
      }
    } else {
      setPkg(null);
      setEditingPkg(null);
    }
  }, [lensSubtypeId, packageId]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof LensPackage
  ) => {
    if (editingPkg) {
      setEditingPkg({
        ...editingPkg,
        [field]: e.target.value
      });
    }
  };

  const handleToggleRecommended = (checked: boolean) => {
    if (editingPkg) {
      setEditingPkg({
        ...editingPkg,
        isRecommended: checked
      });
    }
  };

  const handleIconChange = (newIconName: string) => {
    if (editingPkg) {
      setEditingPkg({
        ...editingPkg,
        iconName: newIconName
      });
    }
    setIsIconDialogOpen(false);
  };

  const handleSave = () => {
    if (editingPkg && pkg) {
      // In a real app, you would send this data to your backend API
      // For now, we'll just update the local state (which won't persist across page loads)
      // and then navigate back.
      console.log("Saving package:", editingPkg);
      // This mock update won't affect the list page's mock data directly,
      // but demonstrates the save action.
      setPkg({
        ...editingPkg,
        price: Number(editingPkg.price),
        originalPrice: editingPkg.originalPrice ? Number(editingPkg.originalPrice) : undefined
      });
      router.back(); // Go back to the list page after saving
    }
  };

  const handleCancel = () => {
    router.back(); // Go back without saving changes
  };

  const openIconDialog = () => {
    setIsIconDialogOpen(true);
  };

  const closeIconDialog = () => {
    setIsIconDialogOpen(false);
  };

  if (!pkg || !editingPkg) {
    return (
      <div className="flex justify-center py-8 px-4">
        <div className="w-full max-w-3xl space-y-6">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl font-bold">Loading Package Details...</h1>
          </div>
          <Card>
            <CardContent className="text-center text-muted-foreground py-8">
              Package not found or loading.
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h1 className="text-3xl font-bold">
            Manage {parentSubtypeTitle} Lens Package: {pkg.title}
          </h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Package Details</CardTitle>
            <CardDescription>Edit the details for this lens package.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className={cn("relative p-2 rounded-md", editingPkg.color || "bg-muted")}>
                <IconWrapper
                  iconName={editingPkg.iconName || "Package"}
                  className={cn("h-8 w-8", editingPkg.color ? "text-white" : "text-foreground")}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border shadow-sm"
                  onClick={openIconDialog}
                  aria-label={`Edit icon for ${editingPkg.title}`}
                >
                  <Pencil className="h-3 w-3" />
                </Button>
              </div>
              <div className="flex-1">
                <Label htmlFor="title" className="sr-only">
                  Title
                </Label>
                <Input
                  id="title"
                  value={editingPkg.title}
                  onChange={(e) => handleInputChange(e, "title")}
                  className="text-2xl font-bold"
                  aria-label="Package title"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="description" className="text-sm font-medium">
                Description
              </Label>
              <Textarea
                id="description"
                value={editingPkg.description}
                onChange={(e) => handleInputChange(e, "description")}
                className="mt-1 text-sm text-muted-foreground"
                rows={4}
                aria-label="Package description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price" className="text-sm font-medium">
                  Price (CNY)
                </Label>
                <Input
                  id="price"
                  type="number"
                  value={editingPkg.price}
                  onChange={(e) => handleInputChange(e, "price")}
                  className="mt-1"
                  aria-label="Package price"
                />
              </div>
              <div>
                <Label htmlFor="originalPrice" className="text-sm font-medium">
                  Original Price (Optional)
                </Label>
                <Input
                  id="originalPrice"
                  type="number"
                  value={editingPkg.originalPrice}
                  onChange={(e) => handleInputChange(e, "originalPrice")}
                  className="mt-1"
                  placeholder="e.g., 120.00"
                  aria-label="Package original price"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="color" className="text-sm font-medium">
                Background Color (Tailwind class, e.g., bg-gray-700)
              </Label>
              <Input
                id="color"
                value={editingPkg.color || ""}
                onChange={(e) => handleInputChange(e, "color")}
                className="mt-1"
                placeholder="e.g., bg-blue-500"
                aria-label="Package background color"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isRecommended"
                checked={editingPkg.isRecommended}
                onCheckedChange={handleToggleRecommended}
                aria-label="Toggle recommended status"
              />
              <Label htmlFor="isRecommended">Recommended</Label>
            </div>

            <div className="flex justify-end gap-2">
              <Button onClick={handleSave} aria-label="Save changes">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
              <Button onClick={handleCancel} variant="outline" aria-label="Cancel editing">
                <XCircle className="h-4 w-4 mr-2" />
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Icon Selection Dialog (re-used) */}
        <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Choose an icon</DialogTitle>
              <DialogDescription>Select a new icon for "{editingPkg.title}"</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-6 gap-3 py-4 max-h-[400px] overflow-y-auto">
              {getIconNames().map((iconName) => (
                <Button
                  key={iconName}
                  variant="outline"
                  size="icon"
                  className="h-14 w-14 flex items-center justify-center bg-transparent hover:bg-muted"
                  onClick={() => handleIconChange(iconName)}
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
    </div>
  );
}
