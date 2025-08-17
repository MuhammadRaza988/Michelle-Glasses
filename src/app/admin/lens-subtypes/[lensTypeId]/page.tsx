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
import { PlusCircle, Trash2, Save, XCircle, ArrowLeft, Pencil, Package } from "lucide-react";
import { getIconComponent, getIconNames } from "@/lib/icons";

interface LensSubtype {
  id: string;
  iconName: string;
  title: string;
  description: string;
  isFree: boolean;
}

// Mock data for lens options (to get parent title)
const mockLensOptions = [
  {
    id: "1",
    title: "Single Vision",
    description:
      "General use lenses for common prescriptions and seeing things from distance or nearly.",
    iconName: "Eye"
  },
  {
    id: "2",
    title: "Bifocal & Progressive",
    description: "One pair of glasses corrects vision at near, middle, and far distances.",
    iconName: "BookOpen"
  },
  {
    id: "3",
    title: "Reading",
    description: "General use lenses for near vision correction.",
    iconName: "Book"
  },
  {
    id: "4",
    title: "Non-Prescription",
    description: "Basic lenses with no vision correction.",
    iconName: "Glasses"
  },
  { id: "5", title: "Frame only", description: "Without any lenses", iconName: "Square" }
];

// Define the common lens subtypes
const commonLensSubtypes = [
  {
    id: "np1",
    iconName: "Circle",
    title: "Clear",
    description: "Traditional, transparent lenses perfect for everyday use.",
    isFree: true
  },
  {
    id: "np2",
    iconName: "CloudSun",
    title: "Blue Light Filtering",
    description:
      "Lenses that filter blue-violet light from sun and some digital screens to help preserve your visual comfort.",
    isFree: true
  },
  {
    id: "np3",
    iconName: "ArrowRightLeft",
    title: "Transitions",
    description: "Transitions and other lenses that darken when exposed to direct sunlight.",
    isFree: false
  },
  {
    id: "np4",
    iconName: "Sun",
    title: "Sun",
    description: "Add polarized lenses, tints, or coatings to turn regular frames into sunglasses.",
    isFree: true
  }
];

// Mock data for lens subtypes (in a real app, this would be fetched based on lensTypeId)
const mockLensSubtypes: Record<string, LensSubtype[]> = {
  "1": commonLensSubtypes, // Single Vision will now have these subtypes
  "2": commonLensSubtypes, // Bifocal & Progressive will now have these subtypes
  "3": commonLensSubtypes, // Reading will now have these subtypes
  "4": commonLensSubtypes // Non-Prescription already has these subtypes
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

export default function LensSubtypesPage() {
  const router = useRouter();
  const params = useParams();
  const lensTypeId = params.lensTypeId as string;

  const [parentLensTitle, setParentLensTitle] = useState("Loading...");
  const [lensSubtypes, setLensSubtypes] = useState<LensSubtype[]>([]);
  const [editingSubtypeId, setEditingSubtypeId] = useState<string | null>(null);
  const [currentEditingSubtype, setCurrentEditingSubtype] = useState<LensSubtype | null>(null);
  const [isIconDialogOpen, setIsIconDialogOpen] = useState<boolean>(false);
  const [currentEditingIconSubtypeId, setCurrentEditingIconSubtypeId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const parentOption = mockLensOptions.find((opt) => opt.id === lensTypeId);
    if (parentOption) {
      setParentLensTitle(parentOption.title);
      setLensSubtypes(mockLensSubtypes[lensTypeId] || []);
    } else {
      setParentLensTitle("Unknown Lens Type");
      setLensSubtypes([]);
    }
  }, [lensTypeId]);

  const handleEdit = (subtype: LensSubtype) => {
    setEditingSubtypeId(subtype.id);
    setCurrentEditingSubtype({ ...subtype });
  };

  const handleSave = (id: string) => {
    if (currentEditingSubtype) {
      setLensSubtypes((prevSubtypes) =>
        prevSubtypes.map((subtype) => (subtype.id === id ? { ...currentEditingSubtype } : subtype))
      );
    }
    setEditingSubtypeId(null);
    setCurrentEditingSubtype(null);
  };

  const handleCancel = () => {
    setEditingSubtypeId(null);
    setCurrentEditingSubtype(null);
  };

  const handleDelete = (id: string) => {
    setLensSubtypes((prevSubtypes) => prevSubtypes.filter((subtype) => subtype.id !== id));
  };

  const handleAddSubtype = () => {
    const newId = String(Date.now());
    setLensSubtypes((prevSubtypes) => [
      ...prevSubtypes,
      {
        id: newId,
        iconName: "PlusCircle",
        title: "New Lens Subtype",
        description: "Description for new lens subtype.",
        isFree: false
      }
    ]);
    setEditingSubtypeId(newId);
    setCurrentEditingSubtype({
      id: newId,
      iconName: "PlusCircle",
      title: "New Lens Subtype",
      description: "Description for new lens subtype.",
      isFree: false
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof LensSubtype
  ) => {
    if (currentEditingSubtype) {
      setCurrentEditingSubtype({
        ...currentEditingSubtype,
        [field]: e.target.value
      });
    }
  };

  const handleToggleFree = (checked: boolean) => {
    if (currentEditingSubtype) {
      setCurrentEditingSubtype({
        ...currentEditingSubtype,
        isFree: checked
      });
    }
  };

  const handleIconChange = (subtypeId: string, newIconName: string) => {
    // Update the icon in the main list
    setLensSubtypes((prevSubtypes) =>
      prevSubtypes.map((subtype) =>
        subtype.id === subtypeId ? { ...subtype, iconName: newIconName } : subtype
      )
    );

    // Also update in editing state if currently editing
    if (currentEditingSubtype && currentEditingSubtype.id === subtypeId) {
      setCurrentEditingSubtype({
        ...currentEditingSubtype,
        iconName: newIconName
      });
    }

    setIsIconDialogOpen(false);
    setCurrentEditingIconSubtypeId(null);
  };

  const openIconDialog = (subtypeId: string) => {
    setCurrentEditingIconSubtypeId(subtypeId);
    setIsIconDialogOpen(true);
  };

  const closeIconDialog = () => {
    setIsIconDialogOpen(false);
    setCurrentEditingIconSubtypeId(null);
  };

  // Lens subtypes that should have package configuration
  const packageSubtypes = ["np1", "np2", "np3", "np4"];

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.back()} aria-label="Go back">
              <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-3xl font-bold">Manage {parentLensTitle} Lens Types</h1>
          </div>
          <Button
            onClick={handleAddSubtype}
            className="flex items-center gap-2"
            aria-label="Add new lens subtype"
          >
            <PlusCircle className="h-4 w-4" />
            Add New Lens Subtype
          </Button>
        </div>

        {lensSubtypes.length === 0 && (
          <Card>
            <CardContent className="text-center text-muted-foreground py-8">
              No lens subtypes defined. Click "Add New Lens Subtype" to start.
            </CardContent>
          </Card>
        )}

        {lensSubtypes.map((subtype) => {
          const isEditing = editingSubtypeId === subtype.id;
          const hasPackages = packageSubtypes.includes(subtype.id);

          return (
            <Card key={subtype.id} className="w-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-4">
                  <div className="relative p-2 rounded-md bg-muted">
                    <IconWrapper
                      iconName={
                        isEditing ? currentEditingSubtype?.iconName || "Circle" : subtype.iconName
                      }
                      className="h-6 w-6 text-foreground"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-background border shadow-sm"
                      onClick={() => openIconDialog(subtype.id)}
                      aria-label={`Edit icon for ${subtype.title}`}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    {isEditing ? (
                      <Input
                        value={currentEditingSubtype?.title}
                        onChange={(e) => handleInputChange(e, "title")}
                        className="text-lg font-semibold"
                        aria-label={`Edit title for ${subtype.title}`}
                      />
                    ) : (
                      <CardTitle className="text-lg font-semibold">{subtype.title}</CardTitle>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  {hasPackages && (
                    <Button
                      onClick={() => router.push(`/admin/lens-packages/${subtype.id}`)}
                      size="sm"
                      variant="outline"
                      aria-label={`Manage packages for ${subtype.title}`}
                    >
                      <Package className="h-4 w-4 mr-2" />
                      Packages
                    </Button>
                  )}
                  {isEditing ? (
                    <div className="flex items-center space-x-2">
                      <Switch
                        id={`free-toggle-${subtype.id}`}
                        checked={currentEditingSubtype?.isFree}
                        onCheckedChange={handleToggleFree}
                        aria-label={`Toggle free status for ${subtype.title}`}
                      />
                      <Label htmlFor={`free-toggle-${subtype.id}`}>Free</Label>
                    </div>
                  ) : (
                    <span
                      className={`font-semibold ${
                        subtype.isFree ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {subtype.isFree ? "FREE" : "PAID"}
                    </span>
                  )}
                  {isEditing ? (
                    <>
                      <Button
                        onClick={() => handleSave(subtype.id)}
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
                      onClick={() => handleEdit(subtype)}
                      size="sm"
                      variant="outline"
                      aria-label="Edit lens subtype"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                  <Button
                    onClick={() => handleDelete(subtype.id)}
                    size="sm"
                    variant="destructive"
                    aria-label="Delete lens subtype"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={currentEditingSubtype?.description}
                    onChange={(e) => handleInputChange(e, "description")}
                    className="text-sm text-muted-foreground"
                    rows={3}
                    aria-label={`Edit description for ${subtype.title}`}
                  />
                ) : (
                  <CardDescription className="text-sm text-muted-foreground">
                    {subtype.description}
                  </CardDescription>
                )}
              </CardContent>
            </Card>
          );
        })}

        {/* Icon Selection Dialog (re-used) */}
        <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Choose an icon</DialogTitle>
              <DialogDescription>
                Select a new icon for "
                {currentEditingIconSubtypeId
                  ? lensSubtypes.find((opt) => opt.id === currentEditingIconSubtypeId)?.title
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
                    currentEditingIconSubtypeId &&
                    handleIconChange(currentEditingIconSubtypeId, iconName)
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
    </div>
  );
}
