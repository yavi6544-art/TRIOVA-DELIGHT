/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  PenTool, 
  BookOpen, 
  BookCopy, 
  Pencil, 
  Gamepad2, 
  Trophy, 
  Gift, 
  Sparkles, 
  Heart, 
  Printer, 
  ShoppingBag, 
  Trash2, 
  Plus, 
  ChevronRight,
  Info,
  Check,
  AlertCircle,
  Clock,
  Unlock,
  Lock,
  RefreshCw,
  Search,
  ShoppingCart,
  MapPin,
  X
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  PenTool,
  BookOpen,
  BookCopy,
  Pencil,
  Gamepad2,
  Trophy,
  Gift,
  Sparkles,
  Heart,
  Printer,
  ShoppingBag,
  Trash2,
  Plus,
  ChevronRight,
  Info,
  Check,
  AlertCircle,
  Clock,
  Unlock,
  Lock,
  RefreshCw,
  Search,
  ShoppingCart,
  MapPin,
  X
};

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "w-5 h-5", size }: LucideIconProps) {
  const IconComponent = iconMap[name] || Info;
  return <IconComponent className={className} size={size} />;
}
