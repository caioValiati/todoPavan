import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface TodoInputProps {
  onAdd: (descricao: string) => void;
  isLoading?: boolean;
}

export const TodoInput = ({ onAdd, isLoading }: TodoInputProps) => {
  const [descricao, setDescricao] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (descricao.trim()) {
      onAdd(descricao.trim());
      setDescricao("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
      <div className="relative flex-1">
        <Input
          type="text"
          placeholder="Adicionar nova tarefa..."
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="h-12 pl-4 pr-4 bg-card-background border-border text-foreground placeholder:text-muted-foreground
                     focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300
                     shadow-soft hover:bg-accent/50"
          disabled={isLoading}
        />
      </div>
      <Button
        type="submit"
        disabled={!descricao.trim() || isLoading}
        className="h-12 px-6 bg-gradient-primary hover:bg-gradient-hover border-0 
                   shadow-elegant hover:shadow-elegant/70 transition-all duration-300
                   hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
      >
        <Plus className="w-5 h-5 mr-2" />
        Adicionar
      </Button>
    </form>
  );
};