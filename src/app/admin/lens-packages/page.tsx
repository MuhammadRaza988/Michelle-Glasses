"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  PlusCircle,
  Trash2,
  Save,
  XCircle,
  ArrowLeft,
  Pencil,
  Package,
  Settings,
  Eye
} from "lucide-react";
import { getIconComponent, getIconNames } from "@/lib/icons";

interface LensPackage {
  id: string;
  title: string;
  description: string;
  iconName: string;
  price: number;
  originalPrice?: number;
  isRecommended: boolean;
  color?: string;
  colors?: { class: string; tooltip?: string }[];
  badge?: string;
  sortOrder: number;
  isActive: boolean;
  lensSubtypeId: string;
  lensSubtype?: {
    name: string;
    lensType?: {
      title: string;
    };
  };
}

interface LensSubtype {
  id: string;
  name: string;
  lensType?: {
    title: string;
  };
}

export default function GlobalLensPackagesPage() {
  const router = useRouter();
  const [lensPackages, setLensPackages] = useState<LensPackage[]>([]);
  const [lensSubtypes, setLensSubtypes] = useState<LensSubtype[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPackageId, setEditingPackageId] = useState<string | null>(null);
  const [editingPackage, setEditingPackage] = useState<Partial<LensPackage>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPackage, setNewPackage] = useState<Partial<LensPackage>>({});
  const [isIconDialogOpen, setIsIconDialogOpen] = useState(false);
  const [currentEditingIconId, setCurrentEditingIconId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch lens packages
      const packagesResponse = await fetch("/api/lens-packages");
      if (packagesResponse.ok) {
        const packagesData = await packagesResponse.json();
        console.log("Fetched lens packages:", packagesData);
        setLensPackages(packagesData);
      }

      // Fetch lens subtypes
      const subtypesResponse = await fetch("/api/lens-subtypes");
      if (subtypesResponse.ok) {
        const subtypesData = await subtypesResponse.json();
        setLensSubtypes(subtypesData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (pkg: LensPackage) => {
    setEditingPackageId(pkg.id);
    setEditingPackage({ ...pkg });
  };

  const handleSave = async (id: string) => {
    try {
      const response = await fetch(`/api/lens-packages/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingPackage)
      });

      if (response.ok) {
        const updatedPackage = await response.json();
        setLensPackages((prev) => prev.map((pkg) => (pkg.id === id ? updatedPackage : pkg)));
        setEditingPackageId(null);
        setEditingPackage({});
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update package");
      }
    } catch (error) {
      console.error("Error updating lens package:", error);
      alert(`Error updating package: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };

  const handleCancel = () => {
    setEditingPackageId(null);
    setEditingPackage({});
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lens package?")) return;

    try {
      const response = await fetch(`/api/lens-packages/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        setLensPackages((prev) => prev.filter((pkg) => pkg.id !== id));
        alert("Package deleted successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete package");
      }
    } catch (error) {
      console.error("Error deleting lens package:", error);
      alert(`Error deleting package: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };

  const handleAddPackage = async () => {
    try {
      const response = await fetch("/api/lens-packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPackage)
      });

      if (response.ok) {
        const addedPackage = await response.json();
        setLensPackages((prev) => [...prev, addedPackage]);
        setNewPackage({});
        setShowAddForm(false);
        alert("Package added successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add package");
      }
    } catch (error) {
      console.error("Error adding lens package:", error);
      alert(`Error adding package: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };

  const handleIconChange = async (packageId: string, newIconName: string) => {
    try {
      const response = await fetch(`/api/lens-packages/${packageId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ iconName: newIconName })
      });

      console.log(response);

      if (response.ok) {
        setLensPackages((prev) =>
          prev.map((pkg) => (pkg.id === packageId ? { ...pkg, iconName: newIconName } : pkg))
        );
        console.log(lensPackages);
        setIsIconDialogOpen(false);
        setCurrentEditingIconId(null);
        alert("Icon updated successfully!");
      } else {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update icon");
      }
    } catch (error) {
      console.error("Error updating icon:", error);
      alert(`Error updating icon: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
  };

  const openIconDialog = (packageId: string) => {
    setCurrentEditingIconId(packageId);
    setIsIconDialogOpen(true);
  };

  const closeIconDialog = () => {
    setIsIconDialogOpen(false);
    setCurrentEditingIconId(null);
  };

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading lens packages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Global Lens Packages Management</h1>
            <p className="text-gray-600 mt-2">Configure lens packages across all lens subtypes</p>
          </div>
        </div>

        {/* Add New Package Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Add New Lens Package</CardTitle>
                <CardDescription>Create a new lens package for any lens subtype</CardDescription>
              </div>
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2"
              >
                {showAddForm ? <XCircle className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
                {showAddForm ? "Cancel" : "Add Package"}
              </Button>
            </div>
          </CardHeader>
          {showAddForm && (
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Input
                  placeholder="Package Title"
                  value={newPackage.title || ""}
                  onChange={(e) => setNewPackage({ ...newPackage, title: e.target.value })}
                />

                <Textarea
                  placeholder="Description"
                  value={newPackage.description || ""}
                  onChange={(e) => setNewPackage({ ...newPackage, description: e.target.value })}
                />

                <Select
                  value={newPackage.lensSubtypeId}
                  onValueChange={(value) => setNewPackage({ ...newPackage, lensSubtypeId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Lens Subtype" />
                  </SelectTrigger>
                  <SelectContent>
                    {lensSubtypes.map((subtype) => (
                      <SelectItem key={subtype.id} value={subtype.id}>
                        {subtype.lensType?.title} - {subtype.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  type="number"
                  placeholder="Price"
                  value={newPackage.price || ""}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, price: parseFloat(e.target.value) })
                  }
                />

                <Input
                  type="number"
                  placeholder="Original Price (Optional)"
                  value={newPackage.originalPrice || ""}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, originalPrice: parseFloat(e.target.value) })
                  }
                />

                <Input
                  type="number"
                  placeholder="Sort Order"
                  value={newPackage.sortOrder || ""}
                  onChange={(e) =>
                    setNewPackage({ ...newPackage, sortOrder: parseInt(e.target.value) })
                  }
                />
              </div>

              <div className="flex items-center space-x-4 mt-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="recommended"
                    checked={newPackage.isRecommended || false}
                    onCheckedChange={(checked) =>
                      setNewPackage({ ...newPackage, isRecommended: checked })
                    }
                  />
                  <Label htmlFor="recommended">Recommended</Label>
                </div>

                <Input
                  placeholder="Badge Text (Optional)"
                  value={newPackage.badge || ""}
                  onChange={(e) => setNewPackage({ ...newPackage, badge: e.target.value })}
                  className="w-48"
                />
              </div>

              <div className="flex justify-end mt-4">
                <Button onClick={handleAddPackage} className="flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Add Package
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Lens Packages Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Current Lens Packages</CardTitle>
            <CardDescription>Manage existing lens packages for all lens subtypes</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Icon</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Lens Type - Subtype</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lensPackages.map((pkg) => {
                  const isEditing = editingPackageId === pkg.id;
                  return (
                    <TableRow key={pkg.id}>
                      <TableCell>
                        <div className="relative">
                          <div className={`p-2 rounded-md ${pkg.color || "bg-muted"}`}>
                            <IconWrapper iconName={pkg.iconName} className="h-6 w-6" />
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-background border shadow-sm"
                            onClick={() => openIconDialog(pkg.id)}
                          >
                            <Pencil className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Input
                            value={editingPackage.title || pkg.title}
                            onChange={(e) =>
                              setEditingPackage({ ...editingPackage, title: e.target.value })
                            }
                          />
                        ) : (
                          <div>
                            <div className="font-medium">{pkg.title}</div>
                            {pkg.badge && (
                              <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                {pkg.badge}
                              </span>
                            )}
                          </div>
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Textarea
                            value={editingPackage.description || pkg.description}
                            onChange={(e) =>
                              setEditingPackage({ ...editingPackage, description: e.target.value })
                            }
                            className="min-h-[60px]"
                          />
                        ) : (
                          pkg.description
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Select
                            value={editingPackage.lensSubtypeId || pkg.lensSubtypeId}
                            onValueChange={(value) =>
                              setEditingPackage({ ...editingPackage, lensSubtypeId: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {lensSubtypes.map((subtype) => (
                                <SelectItem key={subtype.id} value={subtype.id}>
                                  {subtype.lensType?.title} - {subtype.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <div>
                            <div className="font-medium">{pkg.lensSubtype?.lensType?.title}</div>
                            <div className="text-sm text-muted-foreground">
                              {pkg.lensSubtype?.name}
                            </div>
                          </div>
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <div className="space-y-2 min-w-[200px]">
                            <Input
                              type="number"
                              placeholder="Price"
                              className="text-lg font-semibold h-12 px-4"
                              value={
                                editingPackage.price !== undefined
                                  ? editingPackage.price
                                  : pkg.price
                              }
                              onChange={(e) =>
                                setEditingPackage({
                                  ...editingPackage,
                                  price:
                                    e.target.value === "" ? undefined : parseFloat(e.target.value)
                                })
                              }
                            />
                            <Input
                              type="number"
                              placeholder="Original Price"
                              className="text-base h-10 px-3"
                              value={
                                editingPackage.originalPrice !== undefined
                                  ? editingPackage.originalPrice
                                  : pkg.originalPrice || ""
                              }
                              onChange={(e) =>
                                setEditingPackage({
                                  ...editingPackage,
                                  originalPrice:
                                    e.target.value === "" ? undefined : parseFloat(e.target.value)
                                })
                              }
                            />
                          </div>
                        ) : (
                          <div>
                            <div className="font-medium">${pkg.price}</div>
                            {pkg.originalPrice && pkg.originalPrice !== pkg.price && (
                              <div className="text-sm text-muted-foreground line-through">
                                ${pkg.originalPrice}
                              </div>
                            )}
                          </div>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="space-y-2">
                          <span
                            className={`px-2 py-1 rounded-full text-xs ${
                              pkg.isActive
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {pkg.isActive ? "Active" : "Inactive"}
                          </span>
                          {pkg.isRecommended && (
                            <span className="block px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                              Recommended
                            </span>
                          )}
                        </div>
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSave(pkg.id)}>
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={handleCancel}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(pkg)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(pkg.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Packages</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lensPackages.length}</div>
              <p className="text-xs text-muted-foreground">Active packages</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lens Subtypes</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lensSubtypes.length}</div>
              <p className="text-xs text-muted-foreground">Configured subtypes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recommended</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {lensPackages.filter((p) => p.isRecommended).length}
              </div>
              <p className="text-xs text-muted-foreground">Recommended packages</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${lensPackages.reduce((sum, pkg) => sum + parseFloat(pkg.price), 0)}
              </div>
              <p className="text-xs text-muted-foreground">Combined package value</p>
            </CardContent>
          </Card>
        </div>

        {/* Icon Selection Dialog */}
        <Dialog open={isIconDialogOpen} onOpenChange={closeIconDialog}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Choose an icon</DialogTitle>
              <DialogDescription>
                Select a new icon for "
                {currentEditingIconId
                  ? lensPackages.find((p) => p.id === currentEditingIconId)?.title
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
                    currentEditingIconId && handleIconChange(currentEditingIconId, iconName)
                  }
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
