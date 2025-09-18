import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Tarefa } from "@/types/tarefa";
import { tarefaService } from "@/services/tarefaService";

export const useTarefas = () => {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchTarefas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tarefaService.getAll();
      // Sort by creation date, newest first
      const sortedTarefas = data.sort((a, b) => b.dataCriacao - a.dataCriacao);
      setTarefas(sortedTarefas);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro ao carregar tarefas";
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const addTarefa = async (descricao: string) => {
    try {
      setError(null);
      const novaTarefa = {
        descricao,
        dataCriacao: Math.floor(Date.now() / 1000),
        concluida: false,
      };

      const tarefaCriada = await tarefaService.create(novaTarefa);
      setTarefas(prev => [tarefaCriada, ...prev]);
      
      toast({
        title: "Sucesso",
        description: "Tarefa criada com sucesso!",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro ao criar tarefa";
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const toggleTarefa = async (id: string, concluida: boolean) => {
    try {
      setError(null);
      const tarefaAtualizada = await tarefaService.update(id, { concluida });
      setTarefas(prev =>
        prev.map(tarefa =>
          tarefa.id === id ? tarefaAtualizada : tarefa
        )
      );

      toast({
        title: concluida ? "Tarefa concluída!" : "Tarefa reaberta",
        description: concluida 
          ? "Parabéns por completar a tarefa!" 
          : "Tarefa marcada como pendente",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro ao atualizar tarefa";
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  const deleteTarefa = async (id: string) => {
    try {
      setError(null);
      await tarefaService.delete(id);
      setTarefas(prev => prev.filter(tarefa => tarefa.id !== id));
      
      toast({
        title: "Tarefa removida",
        description: "Tarefa deletada com sucesso!",
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erro ao deletar tarefa";
      setError(errorMessage);
      toast({
        title: "Erro",
        description: errorMessage,
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    fetchTarefas();
  }, []);

  return {
    tarefas,
    loading,
    error,
    addTarefa,
    toggleTarefa,
    deleteTarefa,
    refetch: fetchTarefas,
  };
};