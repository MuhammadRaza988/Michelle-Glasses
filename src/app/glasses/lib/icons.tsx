import dynamic from "next/dynamic"
import type { ForwardRefExoticComponent, RefAttributes } from "react"
import type { LucideProps } from "lucide-react"

// Dynamically import lucide icons by name
const createDynamicIcon = (iconName: string) => {
  return dynamic(
    async () => {
      try {
        const { [iconName]: IconComponent } = await import("lucide-react")
        if (IconComponent) return IconComponent as unknown as ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>

        const Fallback: ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> = (props) => (
          <div {...props} className="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs">?</div>
        )
        return Fallback
      } catch (error) {
        const ErrorIcon: ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> = (props) => (
          <div {...props} className="h-6 w-6 bg-red-200 rounded flex items-center justify-center text-xs">!</div>
        )
        return ErrorIcon
      }
    },
    {
      ssr: false,
      loading: () => <div className="h-6 w-6 bg-gray-100 rounded animate-pulse" />,
    },
  )
}

export const iconMap: Record<string, ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>> = {
  Eye: createDynamicIcon("Eye"),
  EyeOff: createDynamicIcon("EyeOff"),
  Glasses: createDynamicIcon("Glasses"),
  Focus: createDynamicIcon("Focus"),
  Target: createDynamicIcon("Target"),
  ZoomIn: createDynamicIcon("ZoomIn"),
  ZoomOut: createDynamicIcon("ZoomOut"),
  Search: createDynamicIcon("Search"),
  DollarSign: createDynamicIcon("DollarSign"),
  Book: createDynamicIcon("Book"),
  BookOpen: createDynamicIcon("BookOpen"),
  BookOpenText: createDynamicIcon("BookOpenText"),
  FileText: createDynamicIcon("FileText"),
  ScrollText: createDynamicIcon("ScrollText"),
  Mountain: createDynamicIcon("Mountain"),
  Telescope: createDynamicIcon("Telescope"),
  Binoculars: createDynamicIcon("Binoculars"),
  Circle: createDynamicIcon("Circle"),
  Square: createDynamicIcon("Square"),
  Triangle: createDynamicIcon("Triangle"),
  Diamond: createDynamicIcon("Diamond"),
  Hexagon: createDynamicIcon("Hexagon"),
  RectangleEllipsis: createDynamicIcon("RectangleEllipsis"),
  LayoutGrid: createDynamicIcon("LayoutGrid"),
  Grid3X3: createDynamicIcon("Grid3X3"),
  Heart: createDynamicIcon("Heart"),
  Activity: createDynamicIcon("Activity"),
  Stethoscope: createDynamicIcon("Stethoscope"),
  Monitor: createDynamicIcon("Monitor"),
  Smartphone: createDynamicIcon("Smartphone"),
  Camera: createDynamicIcon("Camera"),
  Settings: createDynamicIcon("Settings"),
  Tool: createDynamicIcon("Tool"),
  Wrench: createDynamicIcon("Wrench"),
  CheckCircle: createDynamicIcon("CheckCircle"),
  XCircle: createDynamicIcon("XCircle"),
  AlertCircle: createDynamicIcon("AlertCircle"),
  Info: createDynamicIcon("Info"),
  Sun: createDynamicIcon("Sun"),
  Moon: createDynamicIcon("Moon"),
  Star: createDynamicIcon("Star"),
  Cloud: createDynamicIcon("Cloud"),
  CloudSun: createDynamicIcon("CloudSun"),
  ArrowRightLeft: createDynamicIcon("ArrowRightLeft"),
  PlusCircle: createDynamicIcon("PlusCircle"),
  Pencil: createDynamicIcon("Pencil"),
  Trash2: createDynamicIcon("Trash2"),
  Lightbulb: createDynamicIcon("Lightbulb"),
  Gem: createDynamicIcon("Gem"),
  Award: createDynamicIcon("Award"),
  Badge: createDynamicIcon("Badge"),
  Gauge: createDynamicIcon("Gauge"),
  Sparkles: createDynamicIcon("Sparkles"),
  Package: createDynamicIcon("Package"),
}

export const getIconComponent = (
  iconName?: string,
): ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>> | undefined => {
  if (!iconName) return undefined
  return iconMap[iconName]
}


