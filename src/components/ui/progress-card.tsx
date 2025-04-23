
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  title: string;
  value: number;
  target: number;
  unit?: string;
  color?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function ProgressCard({
  title,
  value,
  target,
  unit = "",
  color = "health",
  icon,
  className,
}: ProgressCardProps) {
  const percentage = Math.round((value / target) * 100);
  
  return (
    <div className={cn(
      "glass rounded-xl p-6 transition-all card-hover", 
      className
    )}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-medium text-base">{title}</h3>
        </div>
        {icon && (
          <div className={cn(
            "h-9 w-9 flex items-center justify-center rounded-lg",
            `bg-${color}-100 text-${color}-600`
          )}>
            {icon}
          </div>
        )}
      </div>
      
      <div className="mt-2">
        <div className="flex justify-between items-center mb-2">
          <span className="text-2xl font-bold">
            {value}
            <span className="text-gray-500 text-sm font-medium ml-1">{unit}</span>
          </span>
          <span className="text-sm text-gray-500 font-medium">
            Target: {Number.isNaN(target) ? 0 : target} {unit}
          </span>
        </div>
        
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all progress-bar-animate",
              `bg-${color}-500`
            )} 
            style={{ width: `${percentage}%` }}
          />
        </div>
        
        <div
          className={`mt-2 text-sm text-gray-500 ${
            percentage > 120 ? 'text-red-400' : percentage > 100 ? 'text-yellow-500' : ''
          }`}
        >
          {Number.isNaN(percentage) ? 0 : percentage}% від добової цілі
        </div>
      </div>
    </div>
  );
}
