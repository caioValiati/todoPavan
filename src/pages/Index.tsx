import { useTarefas } from "@/hooks/useTarefas";
import { TodoInput } from "@/components/TodoInput";
import { TodoItem } from "@/components/TodoItem";
import { CheckCircle2, Circle, ListTodo } from "lucide-react";

const Index = () => {
  const { tarefas, loading, addTarefa, toggleTarefa, deleteTarefa } = useTarefas();

  const tarefasPendentes = tarefas.filter(t => !t.concluida);
  const tarefasConcluidas = tarefas.filter(t => t.concluida);

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-6 shadow-elegant">
            <ListTodo className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Minhas Tarefas
          </h1>
          <p className="text-xl text-muted-foreground">
            Organize e acompanhe suas tarefas diárias
          </p>
        </div>

        {/* Add Todo Input */}
        <TodoInput onAdd={addTarefa} isLoading={loading} />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-gradient-card border border-border shadow-soft">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <ListTodo className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{tarefas.length}</p>
                <p className="text-sm text-muted-foreground">Total</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-gradient-card border border-border shadow-soft">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
                <Circle className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{tarefasPendentes.length}</p>
                <p className="text-sm text-muted-foreground">Pendentes</p>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-gradient-card border border-border shadow-soft">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{tarefasConcluidas.length}</p>
                <p className="text-sm text-muted-foreground">Concluídas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && tarefas.length === 0 && (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Carregando tarefas...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && tarefas.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <ListTodo className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Nenhuma tarefa encontrada
            </h3>
            <p className="text-muted-foreground">
              Adicione sua primeira tarefa para começar!
            </p>
          </div>
        )}

        {/* Todo Lists */}
        {tarefas.length > 0 && (
          <div className="space-y-8">
            {/* Pending Tasks */}
            {tarefasPendentes.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Circle className="w-5 h-5 text-warning" />
                  Pendentes ({tarefasPendentes.length})
                </h2>
                <div className="space-y-3">
                  {tarefasPendentes.map((tarefa) => (
                    <TodoItem
                      key={tarefa.id}
                      tarefa={tarefa}
                      onToggle={toggleTarefa}
                      onDelete={deleteTarefa}
                      isLoading={loading}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Completed Tasks */}
            {tarefasConcluidas.length > 0 && (
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  Concluídas ({tarefasConcluidas.length})
                </h2>
                <div className="space-y-3">
                  {tarefasConcluidas.map((tarefa) => (
                    <TodoItem
                      key={tarefa.id}
                      tarefa={tarefa}
                      onToggle={toggleTarefa}
                      onDelete={deleteTarefa}
                      isLoading={loading}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
