import dynamic from "next/dynamic"
import type { LucideProps } from "lucide-react"
import type { ForwardRefExoticComponent, RefAttributes } from "react"

// A helper function to create a dynamically loaded Lucide icon component
const createDynamicIcon = (iconName: string) => {
  return dynamic(
    async () => {
      try {
        // Use object destructuring to directly get the named export
        const { [iconName]: IconComponent } = await import("lucide-react")

        if (IconComponent) {
          return IconComponent
        } else {
          console.warn(`Icon "${iconName}" not found in lucide-react. Returning a fallback.`)
          const FallbackIcon: ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> = (props) => {
            return (
              <div {...props} className="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs">
                ?
              </div>
            )
          }
          return FallbackIcon
        }
      } catch (error) {
        console.error(`Error loading icon "${iconName}":`, error)
        const ErrorIcon: ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> = (props) => {
          return (
            <div {...props} className="h-6 w-6 bg-red-200 rounded flex items-center justify-center text-xs">
              !
            </div>
          )
        }
        return ErrorIcon
      }
    },
    {
      ssr: false,
      loading: () => {
        return <div className="h-6 w-6 bg-gray-100 rounded animate-pulse" />
      },
    },
  )
}

// Curated list of reliable Lucide icons for lens types
export const iconMap: Record<string, ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>> = {
  // Vision and lens related icons
  Eye: createDynamicIcon("Eye"),
  EyeOff: createDynamicIcon("EyeOff"),
  Glasses: createDynamicIcon("Glasses"),
  Focus: createDynamicIcon("Focus"),
  Target: createDynamicIcon("Target"),
  ZoomIn: createDynamicIcon("ZoomIn"),
  ZoomOut: createDynamicIcon("ZoomOut"),
  Search: createDynamicIcon("Search"),
  DollarSign: createDynamicIcon("DollarSign"),

  // Reading and document icons
  Book: createDynamicIcon("Book"),
  BookOpen: createDynamicIcon("BookOpen"),
  BookOpenText: createDynamicIcon("BookOpenText"),
  FileText: createDynamicIcon("FileText"),
  ScrollText: createDynamicIcon("ScrollText"),

  // Distance and landscape icons
  Mountain: createDynamicIcon("Mountain"),
  Telescope: createDynamicIcon("Telescope"),
  Binoculars: createDynamicIcon("Binoculars"),

  // General purpose icons
  Circle: createDynamicIcon("Circle"), // For Clear lens and colored circles
  Square: createDynamicIcon("Square"),
  Triangle: createDynamicIcon("Triangle"),
  Diamond: createDynamicIcon("Diamond"),
  Hexagon: createDynamicIcon("Hexagon"),

  // Frame and structure icons
  RectangleEllipsis: createDynamicIcon("RectangleEllipsis"),
  LayoutGrid: createDynamicIcon("LayoutGrid"),
  Grid3X3: createDynamicIcon("Grid3X3"),

  // Medical and health icons
  Heart: createDynamicIcon("Heart"),
  Activity: createDynamicIcon("Activity"),
  Stethoscope: createDynamicIcon("Stethoscope"),

  // Technology icons
  Monitor: createDynamicIcon("Monitor"),
  Smartphone: createDynamicIcon("Smartphone"),
  Camera: createDynamicIcon("Camera"),

  // Action icons
  Settings: createDynamicIcon("Settings"),
  Tool: createDynamicIcon("Tool"),
  Wrench: createDynamicIcon("Wrench"),

  // Status icons
  CheckCircle: createDynamicIcon("CheckCircle"),
  XCircle: createDynamicIcon("XCircle"),
  AlertCircle: createDynamicIcon("AlertCircle"),
  Info: createDynamicIcon("Info"),

  // Nature and elements
  Sun: createDynamicIcon("Sun"), // For Sun lens
  Moon: createDynamicIcon("Moon"),
  Star: createDynamicIcon("Star"),
  Cloud: createDynamicIcon("Cloud"),
  CloudSun: createDynamicIcon("CloudSun"), // For Blue Light Filtering
  ArrowRightLeft: createDynamicIcon("ArrowRightLeft"), // For Transitions

  // Admin icons
  PlusCircle: createDynamicIcon("PlusCircle"),
  Pencil: createDynamicIcon("Pencil"),
  Trash2: createDynamicIcon("Trash2"),

  // Misc useful icons
  Lightbulb: createDynamicIcon("Lightbulb"),
  Gem: createDynamicIcon("Gem"),
  Award: createDynamicIcon("Award"),
  Badge: createDynamicIcon("Badge"),
  Gauge: createDynamicIcon("Gauge"), // For Standard Lenses
  Sparkles: createDynamicIcon("Sparkles"), // For Most Popular Lenses
  Package: createDynamicIcon("Package"), // General package icon
}

export const getIconComponent = (
  iconName: string,
): ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> | undefined => {
  return iconMap[iconName]
}

export const getIconNames = (): string[] => {
  return Object.keys(iconMap).sort()
}
