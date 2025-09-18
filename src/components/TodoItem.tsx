import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Trash2, Calendar } from "lucide-react";
import { Tarefa } from "@/types/tarefa";

interface TodoItemProps {
  tarefa: Tarefa;
  onToggle: (id: string, concluida: boolean) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

export const TodoItem = ({ tarefa, onToggle, onDelete, isLoading }: TodoItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(tarefa.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  return (
    <div
      className={`group relative p-4 rounded-xl bg-gradient-card border border-border
                  hover:bg-gradient-hover shadow-soft hover:shadow-elegant/30
                  transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 
                  ${tarefa.concluida ? "opacity-70" : ""}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          <Checkbox
            checked={tarefa.concluida}
            onCheckedChange={(checked) => onToggle(tarefa.id, checked as boolean)}
            disabled={isLoading}
            className="w-5 h-5 border-2 border-muted-foreground data-[state=checked]:bg-success
                       data-[state=checked]:border-success data-[state=checked]:text-success-foreground
                       transition-all duration-200"
          />
        </div>

        <div className="flex-1 min-w-0">
          <p
            className={`text-base font-medium leading-relaxed transition-all duration-200 ${
              tarefa.concluida
                ? "line-through text-muted-foreground"
                : "text-card-foreground"
            }`}
          >
            {tarefa.descricao}
          </p>
          
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(tarefa.dataCriacao)}</span>
          </div>
        </div>

        <div className="flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isLoading || isDeleting}
            className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive 
                       hover:bg-destructive/10 transition-all duration-200
                       opacity-0 group-hover:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Loading overlay */}
      {(isLoading || isDeleting) && (
        <div className="absolute inset-0 bg-background/50 rounded-xl flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
};