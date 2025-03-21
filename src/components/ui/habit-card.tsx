
import { useState } from "react";
import { CheckCircle, XCircle, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitCardProps {
  name: string;
  description?: string;
  streak?: number;
  category?: string;
  frequency?: string;
  status?: "completed" | "missed" | "pending";
  onStatusChange?: (status: "completed" | "missed" | "pending") => void;
  className?: string;
}

export function HabitCard({
  name,
  description,
  streak = 0,
  category = "General",
  frequency = "Daily",
  status = "pending",
  onStatusChange,
  className,
}: HabitCardProps) {
  const [currentStatus, setCurrentStatus] = useState(status);
  
  const handleStatusChange = (newStatus: "completed" | "missed" | "pending") => {
    setCurrentStatus(newStatus);
    if (onStatusChange) {
      onStatusChange(newStatus);
    }
  };

  return (
    <div className={cn(
      "glass rounded-xl p-5 transition-all card-hover border border-gray-100",
      currentStatus === "completed" && "border-l-4 border-l-green-500",
      currentStatus === "missed" && "border-l-4 border-l-red-500",
      currentStatus === "pending" && "border-l-4 border-l-gray-300",
      className
    )}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">{name}</h3>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>
        
        <div className="flex space-x-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-habits-100 text-habits-800">
            {category}
          </span>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
            {frequency}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => handleStatusChange("completed")}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === "completed" ? "text-green-500" : "text-gray-400 hover:text-green-500"
            )}
          >
            <CheckCircle className="h-6 w-6" />
          </button>
          
          <button
            onClick={() => handleStatusChange("missed")}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === "missed" ? "text-red-500" : "text-gray-400 hover:text-red-500"
            )}
          >
            <XCircle className="h-6 w-6" />
          </button>
          
          <button
            onClick={() => handleStatusChange("pending")}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === "pending" ? "text-gray-500" : "text-gray-400 hover:text-gray-500"
            )}
          >
            <Circle className="h-6 w-6" />
          </button>
        </div>
        
        <div className="flex items-center">
          <span className="text-sm font-medium flex items-center">
            <span className={cn(
              "mr-1.5 h-2 w-2 rounded-full inline-block",
              streak > 0 ? "bg-green-500" : "bg-gray-300"
            )}></span>
            {streak} day streak
          </span>
        </div>
      </div>
    </div>
  );
}
