
import { cn } from "@/lib/utils";

type EventCategory = "work" | "fitness" | "personal" | "health" | "other";

interface CalendarEventProps {
  title: string;
  time: string;
  category: EventCategory;
  description?: string;
  isCompleted?: boolean;
  className?: string;
  onClick?: () => void;
}

const categoryColors: Record<EventCategory, string> = {
  work: "border-blue-500 bg-blue-50",
  fitness: "border-green-500 bg-green-50",
  personal: "border-purple-500 bg-purple-50",
  health: "border-red-500 bg-red-50",
  other: "border-gray-500 bg-gray-50",
};

export function CalendarEvent({
  title,
  time,
  category,
  description,
  isCompleted = false,
  className,
  onClick,
}: CalendarEventProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-lg p-3 border-l-4 mb-2 transition-all cursor-pointer",
        categoryColors[category],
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
        <div className="text-sm font-medium">{time}</div>
      </div>
    </div>
  );
}
