
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ 
  title, 
  value, 
  change, 
  positive = true, 
  icon, 
  className 
}: StatCardProps) {
  return (
    <div className={cn(
      "glass rounded-xl p-6 overflow-hidden relative card-hover", 
      className
    )}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
          
          {change && (
            <div className="flex items-center mt-2">
              <div className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full",
                positive ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
              )}>
                {positive ? '↑' : '↓'} {change}
              </div>
            </div>
          )}
        </div>
        
        {icon && (
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
        )}
      </div>
      
      <div 
        className={cn(
          "absolute bottom-0 left-0 h-1 transition-all", 
          positive ? "bg-green-500" : "bg-red-500"
        )} 
        style={{ width: '40%' }} 
      />
    </div>
  );
}
