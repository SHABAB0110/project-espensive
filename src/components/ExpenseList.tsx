import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
}

interface ExpenseListProps {
  expenses: Expense[];
  onUpdate: () => void;
}

const categoryColors: Record<string, string> = {
  food: "bg-orange-500/10 text-orange-700 border-orange-500/20",
  transport: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  entertainment: "bg-purple-500/10 text-purple-700 border-purple-500/20",
  utilities: "bg-yellow-500/10 text-yellow-700 border-yellow-500/20",
  healthcare: "bg-red-500/10 text-red-700 border-red-500/20",
  shopping: "bg-pink-500/10 text-pink-700 border-pink-500/20",
  other: "bg-gray-500/10 text-gray-700 border-gray-500/20",
};

const ExpenseList = ({ expenses, onUpdate }: ExpenseListProps) => {
  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase.from("expenses").delete().eq("id", id);
      
      if (error) throw error;
      
      toast.success("Expense deleted successfully");
      onUpdate();
    } catch (error: any) {
      toast.error("Failed to delete expense");
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p>No expenses yet. Add your first expense to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[400px] overflow-y-auto">
      {expenses.slice(0, 10).map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between p-4 rounded-lg border border-border/50 bg-card/50 hover:bg-card transition-colors"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold">{expense.title}</h3>
              <Badge variant="outline" className={categoryColors[expense.category]}>
                {expense.category}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {new Date(expense.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            {expense.description && (
              <p className="text-sm text-muted-foreground mt-1">{expense.description}</p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold text-destructive">
              ${expense.amount.toFixed(2)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(expense.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
