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
import {
  PlusCircle,
  Trash2,
  Save,
  XCircle,
  ArrowLeft,
  Pencil,
  Settings,
  Eye,
  BarChart3
} from "lucide-react";
import { getIconComponent, getIconNames } from "@/lib/icons";

interface LensSubtype {
  id: string;
  name: string;
  description: string;
  iconName: string;
  isActive: boolean;
  sortOrder: number;
  lensTypeId: string;
  lensType?: {
    title: string;
  };
}

interface LensType {
  id: string;
  title: string;
}

export default function GlobalLensSubtypesPage() {
  const router = useRouter();
  const [lensSubtypes, setLensSubtypes] = useState<LensSubtype[]>([]);
  const [lensTypes, setLensTypes] = useState<LensType[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSubtypeId, setEditingSubtypeId] = useState<string | null>(null);
  const [editingSubtype, setEditingSubtype] = useState<Partial<LensSubtype>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSubtype, setNewSubtype] = useState<Partial<LensSubtype>>({});
  const [isIconDialogOpen, setIsIconDialogOpen] = useState(false);
  const [currentEditingIconId, setCurrentEditingIconId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch lens subtypes
      const subtypesResponse = await fetch("/api/lens-subtypes");
      if (subtypesResponse.ok) {
        const subtypesData = await subtypesResponse.json();
        setLensSubtypes(subtypesData);
      }

      // Fetch lens types
      const lensTypesResponse = await fetch("/api/lens-types");
      if (lensTypesResponse.ok) {
        const lensTypesData = await lensTypesResponse.json();
        setLensTypes(lensTypesData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (subtype: LensSubtype) => {
    setEditingSubtypeId(subtype.id);
    setEditingSubtype({ ...subtype });
  };

  const handleSave = async (id: string) => {
    try {
      const response = await fetch(`/api/lens-subtypes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingSubtype)
      });

      if (response.ok) {
        setLensSubtypes((prev) =>
          prev.map((subtype) => (subtype.id === id ? { ...subtype, ...editingSubtype } : subtype))
        );
        setEditingSubtypeId(null);
        setEditingSubtype({});
      }
    } catch (error) {
      console.error("Error updating lens subtype:", error);
    }
  };

  const handleCancel = () => {
    setEditingSubtypeId(null);
    setEditingSubtype({});
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lens subtype?")) return;

    try {
      const response = await fetch(`/api/lens-subtypes/${id}`, {
        method: "DELETE"
      });

      if (response.ok) {
        setLensSubtypes((prev) => prev.filter((subtype) => subtype.id !== id));
      }
    } catch (error) {
      console.error("Error deleting lens subtype:", error);
    }
  };

  const handleAddSubtype = async () => {
    try {
      const response = await fetch("/api/lens-subtypes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newSubtype)
      });

      if (response.ok) {
        const addedSubtype = await response.json();
        setLensSubtypes((prev) => [...prev, addedSubtype]);
        setNewSubtype({});
        setShowAddForm(false);
      }
    } catch (error) {
      console.error("Error adding lens subtype:", error);
    }
  };

  const handleIconChange = async (subtypeId: string, newIconName: string) => {
    try {
      const response = await fetch(`/api/lens-subtypes/${subtypeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ iconName: newIconName })
      });

      if (response.ok) {
        setLensSubtypes((prev) =>
          prev.map((subtype) =>
            subtype.id === subtypeId ? { ...subtype, iconName: newIconName } : subtype
          )
        );
        setIsIconDialogOpen(false);
        setCurrentEditingIconId(null);
      }
    } catch (error) {
      console.error("Error updating icon:", error);
    }
  };

  const openIconDialog = (subtypeId: string) => {
    setCurrentEditingIconId(subtypeId);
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
          <p className="text-gray-600">Loading lens subtypes...</p>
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
            <h1 className="text-3xl font-bold text-gray-900">Global Lens Subtypes Management</h1>
            <p className="text-gray-600 mt-2">Configure lens subtypes across all lens types</p>
          </div>
        </div>

        {/* Add New Subtype Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Add New Lens Subtype</CardTitle>
                <CardDescription>Create a new lens subtype for any lens type</CardDescription>
              </div>
              <Button
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2"
              >
                {showAddForm ? <XCircle className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
                {showAddForm ? "Cancel" : "Add Subtype"}
              </Button>
            </div>
          </CardHeader>
          {showAddForm && (
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input
                  placeholder="Subtype Name"
                  value={newSubtype.name || ""}
                  onChange={(e) => setNewSubtype({ ...newSubtype, name: e.target.value })}
                />

                <Textarea
                  placeholder="Description"
                  value={newSubtype.description || ""}
                  onChange={(e) => setNewSubtype({ ...newSubtype, description: e.target.value })}
                />

                <Select
                  value={newSubtype.lensTypeId}
                  onValueChange={(value) => setNewSubtype({ ...newSubtype, lensTypeId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Lens Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {lensTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  type="number"
                  placeholder="Sort Order"
                  value={newSubtype.sortOrder || ""}
                  onChange={(e) =>
                    setNewSubtype({ ...newSubtype, sortOrder: parseInt(e.target.value) })
                  }
                />
              </div>

              <div className="flex justify-end mt-4">
                <Button onClick={handleAddSubtype} className="flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Add Subtype
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Lens Subtypes Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Current Lens Subtypes</CardTitle>
            <CardDescription>Manage existing lens subtypes for all lens types</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Icon</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Lens Type</TableHead>
                  <TableHead>Sort Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lensSubtypes.map((subtype) => {
                  const isEditing = editingSubtypeId === subtype.id;
                  return (
                    <TableRow key={subtype.id}>
                      <TableCell>
                        <div className="relative">
                          <div className="p-2 rounded-md bg-muted">
                            <IconWrapper iconName={subtype.iconName} className="h-6 w-6" />
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-background border shadow-sm"
                            onClick={() => openIconDialog(subtype.id)}
                          >
                            <Pencil className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Input
                            value={editingSubtype.name || subtype.name}
                            onChange={(e) =>
                              setEditingSubtype({ ...editingSubtype, name: e.target.value })
                            }
                          />
                        ) : (
                          subtype.name
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Textarea
                            value={editingSubtype.description || subtype.description || ""}
                            onChange={(e) =>
                              setEditingSubtype({ ...editingSubtype, description: e.target.value })
                            }
                            className="min-h-[60px]"
                          />
                        ) : (
                          subtype.description
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Select
                            value={editingSubtype.lensTypeId || subtype.lensTypeId}
                            onValueChange={(value) =>
                              setEditingSubtype({ ...editingSubtype, lensTypeId: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {lensTypes.map((type) => (
                                <SelectItem key={type.id} value={type.id}>
                                  {type.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          subtype.lensType?.title || "Unknown"
                        )}
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editingSubtype.sortOrder || subtype.sortOrder}
                            onChange={(e) =>
                              setEditingSubtype({
                                ...editingSubtype,
                                sortOrder: parseInt(e.target.value)
                              })
                            }
                          />
                        ) : (
                          subtype.sortOrder
                        )}
                      </TableCell>

                      <TableCell>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            subtype.isActive
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {subtype.isActive ? "Active" : "Inactive"}
                        </span>
                      </TableCell>

                      <TableCell>
                        {isEditing ? (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSave(subtype.id)}>
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={handleCancel}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(subtype)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(subtype.id)}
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
              <CardTitle className="text-sm font-medium">Total Subtypes</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lensSubtypes.length}</div>
              <p className="text-xs text-muted-foreground">Active subtypes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lens Types</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{lensTypes.length}</div>
              <p className="text-xs text-muted-foreground">Configured lens types</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subtypes</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {lensSubtypes.filter((s) => s.isActive).length}
              </div>
              <p className="text-xs text-muted-foreground">Currently active</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average per Type</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {lensTypes.length > 0 ? (lensSubtypes.length / lensTypes.length).toFixed(1) : 0}
              </div>
              <p className="text-xs text-muted-foreground">Subtypes per lens type</p>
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
                  ? lensSubtypes.find((s) => s.id === currentEditingIconId)?.name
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
