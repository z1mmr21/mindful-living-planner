
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FoodItemProps {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
  image?: string;
  onAdd?: (amount: number) => void;
  className?: string;
}

export function FoodItem({
  name,
  calories,
  protein,
  carbs,
  fat,
  serving,
  image,
  onAdd,
  className,
}: FoodItemProps) {
  const [amount, setAmount] = useState(1);

  const handleAdd = () => {
    if (onAdd) {
      onAdd(amount);
    }
  };

  return (
    <div className={cn(
      "glass rounded-lg p-4 transition-all card-hover",
      className
    )}>
      <div className="flex items-center">
        <div className="h-14 w-14 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden mr-4">
          {image ? (
            <img 
              src={image} 
              alt={name} 
              className="h-full w-full object-cover lazy-image"
              loading="lazy"
            />
          ) : (
            <div className="text-gray-400 text-xs text-center">No image</div>
          )}
        </div>
        
        <div className="flex-1">
          <h3 className="font-medium">{name}</h3>
          <p className="text-sm text-gray-500">{serving}</p>
        </div>
      </div>
      
      <div className="mt-3 grid grid-cols-4 gap-2 text-center text-sm">
        <div>
          <p className="font-semibold">{calories}</p>
          <p className="text-xs text-gray-500">ККал</p>
        </div>
        <div>
          <p className="font-semibold">{protein}g</p>
          <p className="text-xs text-gray-500">Білок</p>
        </div>
        <div>
          <p className="font-semibold">{carbs}g</p>
          <p className="text-xs text-gray-500">Вуглеводи</p>
        </div>
        <div>
          <p className="font-semibold">{fat}g</p>
          <p className="text-xs text-gray-500">Жири</p>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center border rounded-md">
          <button 
            className="px-2 py-1 text-gray-500 hover:text-gray-700"
            onClick={() => setAmount(Math.max(1, amount - 1))}
          >
            <Minus size={16} />
          </button>
          <span className="px-2 min-w-8 text-center">{amount}</span>
          <button 
            className="px-2 py-1 text-gray-500 hover:text-gray-700"
            onClick={() => setAmount(amount + 1)}
          >
            <Plus size={16} />
          </button>
        </div>
        
        <button
          onClick={handleAdd}
          className="px-3 py-1.5 bg-nutrition-500 text-white rounded-md text-sm hover:bg-nutrition-600 transition-colors"
        >
          Додати
        </button>
      </div>
    </div>
  );
}
