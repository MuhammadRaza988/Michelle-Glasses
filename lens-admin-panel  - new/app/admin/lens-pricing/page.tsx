"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PlusCircle, Trash2, Save, XCircle, ArrowLeft, Pencil, DollarSign, Eye, Settings } from "lucide-react"

interface PricingRule {
  id: string
  parameterType: string
  minValue: number
  maxValue: number
  price: number
  lensTypeId: string
  lensType?: {
    title: string
  }
}

interface LensType {
  id: string
  title: string
}

export default function GlobalLensPricingPage() {
  const router = useRouter()
  const [pricingRules, setPricingRules] = useState<PricingRule[]>([])
  const [lensTypes, setLensTypes] = useState<LensType[]>([])
  const [loading, setLoading] = useState(true)
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null)
  const [editingRule, setEditingRule] = useState<Partial<PricingRule>>({})
  const [showAddForm, setShowAddForm] = useState(false)
  const [newRule, setNewRule] = useState<Partial<PricingRule>>({})

  const parameterTypes = [
    "SPH", "CYL", "AXIS", "ADD", "PD", 
    "Prism (Vertical)", "Prism (Horizontal)", "Prism (Base Fee)"
  ]

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch pricing rules
      const pricingResponse = await fetch('/api/pricing-rules')
      if (pricingResponse.ok) {
        const pricingData = await pricingResponse.json()
        setPricingRules(pricingData)
      }

      // Fetch lens types
      const lensTypesResponse = await fetch('/api/lens-types')
      if (lensTypesResponse.ok) {
        const lensTypesData = await lensTypesResponse.json()
        setLensTypes(lensTypesData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (rule: PricingRule) => {
    setEditingRuleId(rule.id)
    setEditingRule({ ...rule })
  }

  const handleSave = async (id: string) => {
    try {
      const response = await fetch(`/api/pricing-rules/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingRule)
      })

      if (response.ok) {
        setPricingRules(prev => prev.map(rule => 
          rule.id === id ? { ...rule, ...editingRule } : rule
        ))
        setEditingRuleId(null)
        setEditingRule({})
      }
    } catch (error) {
      console.error('Error updating pricing rule:', error)
    }
  }

  const handleCancel = () => {
    setEditingRuleId(null)
    setEditingRule({})
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this pricing rule?')) return

    try {
      const response = await fetch(`/api/pricing-rules/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setPricingRules(prev => prev.filter(rule => rule.id !== id))
      }
    } catch (error) {
      console.error('Error deleting pricing rule:', error)
    }
  }

  const handleAddRule = async () => {
    try {
      const response = await fetch('/api/pricing-rules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRule)
      })

      if (response.ok) {
        const addedRule = await response.json()
        setPricingRules(prev => [...prev, addedRule])
        setNewRule({})
        setShowAddForm(false)
      }
    } catch (error) {
      console.error('Error adding pricing rule:', error)
    }
  }

  // Calculate total value safely
  const calculateTotalValue = () => {
    return pricingRules.reduce((sum, rule) => {
      const price = Number(rule.price) || 0 // Convert to number, default to 0 if invalid
      return sum + price
    }, 0)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading pricing rules...</p>
        </div>
      </div>
    )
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
            <h1 className="text-3xl font-bold text-gray-900">Global Lens Pricing Management</h1>
            <p className="text-gray-600 mt-2">Configure pricing rules across all lens types</p>
          </div>
        </div>

        {/* Add New Rule Section */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Add New Pricing Rule</CardTitle>
                <CardDescription>Create a new pricing rule for any lens type</CardDescription>
              </div>
              <Button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="flex items-center gap-2"
              >
                {showAddForm ? <XCircle className="h-4 w-4" /> : <PlusCircle className="h-4 w-4" />}
                {showAddForm ? 'Cancel' : 'Add Rule'}
              </Button>
            </div>
          </CardHeader>
          {showAddForm && (
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <Select value={newRule.parameterType} onValueChange={(value) => setNewRule({...newRule, parameterType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Parameter Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {parameterTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Input
                  type="number"
                  placeholder="Min Value"
                  value={newRule.minValue || ''}
                  onChange={(e) => setNewRule({...newRule, minValue: parseFloat(e.target.value)})}
                />
                
                <Input
                  type="number"
                  placeholder="Max Value"
                  value={newRule.maxValue || ''}
                  onChange={(e) => setNewRule({...newRule, maxValue: parseFloat(e.target.value)})}
                />
                
                <Input
                  type="number"
                  placeholder="Price"
                  value={newRule.price || ''}
                  onChange={(e) => setNewRule({...newRule, price: parseFloat(e.target.value)})}
                />
                
                <Select value={newRule.lensTypeId} onValueChange={(value) => setNewRule({...newRule, lensTypeId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Lens Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {lensTypes.map(type => (
                      <SelectItem key={type.id} value={type.id}>{type.title}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-end mt-4">
                <Button onClick={handleAddRule} className="flex items-center gap-2">
                  <PlusCircle className="h-4 w-4" />
                  Add Rule
                </Button>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Pricing Rules Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Current Pricing Rules</CardTitle>
            <CardDescription>
              Manage existing pricing rules for all lens types
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Parameter Type</TableHead>
                  <TableHead>Min Value</TableHead>
                  <TableHead>Max Value</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Lens Type</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingRules.map((rule) => {
                  const isEditing = editingRuleId === rule.id
                  return (
                    <TableRow key={rule.id}>
                      <TableCell>
                        {isEditing ? (
                          <Select 
                            value={editingRule.parameterType || rule.parameterType} 
                            onValueChange={(value) => setEditingRule({...editingRule, parameterType: value})}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {parameterTypes.map(type => (
                                <SelectItem key={type} value={type}>{type}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          rule.parameterType
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editingRule.minValue || rule.minValue}
                            onChange={(e) => setEditingRule({...editingRule, minValue: parseFloat(e.target.value)})}
                          />
                        ) : (
                          rule.minValue
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editingRule.maxValue || rule.maxValue}
                            onChange={(e) => setEditingRule({...editingRule, maxValue: parseFloat(e.target.value)})}
                          />
                        ) : (
                          rule.maxValue
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editingRule.price || rule.price}
                            onChange={(e) => setEditingRule({...editingRule, price: parseFloat(e.target.value)})}
                          />
                        ) : (
                          `$${rule.price}`
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {isEditing ? (
                          <Select 
                            value={editingRule.lensTypeId || rule.lensTypeId} 
                            onValueChange={(value) => setEditingRule({...editingRule, lensTypeId: value})}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {lensTypes.map(type => (
                                <SelectItem key={type.id} value={type.id}>{type.title}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          rule.lensType?.title || 'Unknown'
                        )}
                      </TableCell>
                      
                      <TableCell>
                        {isEditing ? (
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSave(rule.id)}>
                              <Save className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" onClick={handleCancel}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handleEdit(rule)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => handleDelete(rule.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Rules</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pricingRules.length}</div>
              <p className="text-xs text-muted-foreground">Active pricing rules</p>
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
              <CardTitle className="text-sm font-medium">Parameter Types</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{parameterTypes.length}</div>
              <p className="text-xs text-muted-foreground">Available parameters</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${calculateTotalValue().toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">Combined pricing</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}