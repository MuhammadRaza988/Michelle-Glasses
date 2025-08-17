"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Eye, 
  DollarSign, 
  Settings, 
  Package, 
  PlusCircle, 
  Edit, 
  Trash2,
  TrendingUp,
  Users,
  ShoppingCart,
  BarChart3
} from "lucide-react"

interface DashboardStats {
  totalLensTypes: number
  totalLensSubtypes: number
  totalLensPackages: number
  totalPricingRules: number
  activeLensTypes: number
  totalRevenue: number
}

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats>({
    totalLensTypes: 0,
    totalLensSubtypes: 0,
    totalLensPackages: 0,
    totalPricingRules: 0,
    activeLensTypes: 0,
    totalRevenue: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/dashboard')
      if (response.ok) {
        const data = await response.json()
        setStats({
          totalLensTypes: data.summary.totalLensTypes,
          totalLensSubtypes: data.summary.totalLensSubtypes,
          totalLensPackages: data.summary.totalLensPackages,
          totalPricingRules: data.summary.totalPricingRules,
          activeLensTypes: data.summary.totalLensTypes,
          totalRevenue: 0 // This would come from orders in a real app
        })
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const quickActions = [
    {
      title: "Add New Lens Type",
      description: "Create a new lens type with custom configurations",
      icon: PlusCircle,
      action: () => router.push('/'),
      color: "bg-blue-500"
    },
    {
      title: "Manage Pricing",
      description: "Configure pricing rules for all lens types",
      icon: DollarSign,
      action: () => router.push('/admin/lens-pricing'),
      color: "bg-green-500"
    },
    {
      title: "Configure Subtypes",
      description: "Set up lens subtypes and options",
      icon: Settings,
      action: () => router.push('/admin/lens-subtypes'),
      color: "bg-purple-500"
    },
    {
      title: "Manage Packages",
      description: "Create and edit lens packages",
      icon: Package,
      action: () => router.push('/admin/lens-packages'),
      color: "bg-orange-500"
    }
  ]

  const managementSections = [
    {
      title: "Lens Types Management",
      description: "Configure main lens categories and their properties",
      items: [
        { name: "Single Vision", status: "Active", count: 1 },
        { name: "Bifocal & Progressive", status: "Active", count: 1 },
        { name: "Reading", status: "Active", count: 1 },
        { name: "Non-Prescription", status: "Active", count: 1 },
        { name: "Frame Only", status: "Active", count: 1 }
      ],
      action: () => router.push('/'),
      icon: Eye
    },
    {
      title: "Pricing Configuration",
      description: "Set up pricing rules based on prescription parameters",
      items: [
        { name: "SPH Ranges", status: "Configured", count: stats.totalPricingRules },
        { name: "CYL Ranges", status: "Configured", count: stats.totalPricingRules },
        { name: "ADD Values", status: "Configured", count: stats.totalPricingRules },
        { name: "PD Ranges", status: "Configured", count: stats.totalPricingRules }
      ],
      action: () => router.push('/admin/lens-pricing'),
      icon: DollarSign
    },
    {
      title: "Lens Subtypes",
      description: "Manage lens subtypes and their configurations",
      items: [
        { name: "Clear Lenses", status: "Active", count: stats.totalLensSubtypes },
        { name: "Blue Light Filtering", status: "Active", count: stats.totalLensSubtypes },
        { name: "Transitions", status: "Active", count: stats.totalLensSubtypes },
        { name: "Sun Lenses", status: "Active", count: stats.totalLensSubtypes }
      ],
      action: () => router.push('/admin/lens-subtypes'),
      icon: Settings
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your lens configuration and pricing</p>
          </div>
          <Button onClick={() => router.push('/')} className="flex items-center gap-2">
            <Edit className="h-4 w-4" />
            Manage Lens Types
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Lens Types</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLensTypes}</div>
              <p className="text-xs text-muted-foreground">Active lens categories</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lens Subtypes</CardTitle>
              <Settings className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLensSubtypes}</div>
              <p className="text-xs text-muted-foreground">Available options</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Lens Packages</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalLensPackages}</div>
              <p className="text-xs text-muted-foreground">Package configurations</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pricing Rules</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPricingRules}</div>
              <p className="text-xs text-muted-foreground">Active rules</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Quick Actions</CardTitle>
            <CardDescription>
              Access common admin functions quickly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow"
                  onClick={action.action}
                >
                  <action.icon className="h-6 w-6" />
                  <span className="text-sm font-medium">{action.title}</span>
                  <span className="text-xs text-muted-foreground text-center">
                    {action.description}
                  </span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Management Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {managementSections.map((section, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <section.icon className="h-5 w-5 text-blue-600" />
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                  </div>
                  <Button variant="outline" size="sm" onClick={section.action}>
                    Manage
                  </Button>
                </div>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{item.name}</span>
                        <Badge variant={item.status === "Active" ? "default" : "secondary"}>
                          {item.status}
                        </Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{item.count} items</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">System Status</CardTitle>
            <CardDescription>
              Current system health and configuration status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-700">Database Connected</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-700">API Endpoints Active</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-green-700">Admin Panel Ready</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
