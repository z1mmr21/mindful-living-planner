
import { cn } from "@/lib/utils";
import { DeleteIcon, TrashIcon, X } from "lucide-react";

type EventCategory = "work" | "fitness" | "personal" | "health" | "other";

interface CalendarEventProps {
  shouldShowDelete?: boolean,
  title: string;
  time: string;
  category: EventCategory;
  description?: string;
  isCompleted?: boolean;
  className?: string;
  onClick?: () => void;
  onDelete?: (e) => void;
}

enum CATEGORY_MAP {
  "work",
  "fitness",
  "health",
  "personal",
  "other"
};

const categoryColors: Record<EventCategory, string> = {
  work: "border-blue-500 bg-blue-50",
  fitness: "border-green-500 bg-green-50",
  personal: "border-purple-500 bg-purple-50",
  health: "border-red-500 bg-red-50",
  other: "border-gray-500 bg-gray-50",
};

export function CalendarEvent({
  shouldShowDelete = false,
  title,
  time,
  category,
  description,
  isCompleted = false,
  className,
  onClick,
  onDelete,
}: CalendarEventProps) {

  return (
    <div
      onClick={onClick}
      className={cn(
        "flex justify-between items-center rounded-lg p-3 border-l-4 mb-2 transition-all cursor-pointer",
        categoryColors[CATEGORY_MAP[category]],
        isCompleted && "opacity-60",
        "hover:shadow-md",
        className
      )}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className={cn(
            "font-medium",
            isCompleted && "line-through"
          )}>
            {title}
          </h4>
          {description && (
            <p className="text-sm text-gray-600 mt-1">{description}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 items-end">
        <div className="text-sm font-medium">{time}</div>

        {shouldShowDelete && (
          <button 
            className="text-red-500 hover:text-red-700"
            onClick={onDelete}
          >
            <X />
          </button>
        )}
      </div>
    </div>
  );
}
