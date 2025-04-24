
import { useState } from "react";
import { CheckCircle, XCircle, Circle, TrashIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface HabitCardProps {
  isDisabled?: boolean,
  shouldShowDelete?: boolean,
  id?: number;
  title: string;
  description?: string;
  streak?: number;
  category?: string;
  frequencyType?: number;
  status?: number;
  onStatusChange?: (status: States) => void;
  onDelete?: (id: number) => void;
  className?: string;
}

enum Frequency {
  'Щодня',
  'Тричi на тиждень',
  'Щотижня',
  'Щомiсяця',
  'Власна'
}

enum States {
  'completed',
  'pending',
  'missed',
}

export function HabitCard({
  isDisabled = false,
  shouldShowDelete = false,
  id,
  title,
  description,
  category = "General",
  frequencyType = 0,
  status = 1,
  onStatusChange,
  onDelete,
  className,
}: HabitCardProps) {
  const [currentStatus, setCurrentStatus] = useState(status);

  const handleStatusChange = (newStatus: States) => {
    setCurrentStatus(newStatus);
    if (onStatusChange) {
      onStatusChange(newStatus);
    }
  };

  return (
    <div className={cn(
      "glass rounded-xl p-5 transition-all card-hover border border-gray-100",
      currentStatus === 0 && "border-l-4 border-l-green-500",
      currentStatus === 1 && "border-l-4 border-l-gray-300",
      currentStatus === 2 && "border-l-4 border-l-red-500",
      className
    )}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          {description && (
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          )}
        </div>
        
        <div className="flex space-x-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-habits-100 text-habits-800">
            {category}
          </span>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
            {Frequency[frequencyType]}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center space-x-4">
          <button
            disabled={isDisabled}
            onClick={() => handleStatusChange(0)}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === 0 ? "text-green-500" : "text-gray-400 hover:text-green-500"
            )}
          >
            <CheckCircle className="h-6 w-6" />
          </button>
          
          <button
            disabled={isDisabled}
            onClick={() => handleStatusChange(2)}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === 2 ? "text-red-500" : "text-gray-400 hover:text-red-500"
            )}
          >
            <XCircle className="h-6 w-6" />
          </button>
          
          <button
            disabled={isDisabled}
            onClick={() => handleStatusChange(1)}
            className={cn(
              "transition-all p-1 rounded-full",
              currentStatus === 1 ? "text-gray-500" : "text-gray-400 hover:text-gray-500"
            )}
          >
            <Circle className="h-6 w-6" />
          </button>
        </div>
        {shouldShowDelete && (
          <div className="flex items-center">
            <button className="text-red-500 hover:text-red-200" onClick={() => onDelete(id)}>
              <X />
            </button>
          </div>
        )}
        
      </div>
    </div>
  );
}
