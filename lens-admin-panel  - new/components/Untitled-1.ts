import { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

type IconComponent = ForwardRefExoticComponent<LucideProps & RefAttributes<SVGSVGElement>>;

const getIconComponent = (iconName: string): IconComponent => {
  try {
    const Icon = require("lucide-react")[iconName];
    if (Icon) {
      return Icon;
    } else {
      console.warn(`Icon "${iconName}" not found in lucide-react. Returning a fallback.`);
      const FallbackIcon: IconComponent = (props) => {
        return (
          <div {...props} className="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs">
            ?
          </div>
        );
      };
      return FallbackIcon;
    }
  } catch (error) {
    console.error(`Error loading icon "${iconName}":`, error);
    const FallbackIcon: IconComponent = (props) => {
      return (
        <div {...props} className="h-6 w-6 bg-gray-200 rounded flex items-center justify-center text-xs">
          ?
        </div>
      );
    };
    return FallbackIcon;
  }
};

export default getIconComponent;