export interface Tarefa {
  id: string;
  descricao: string;
  dataCriacao: number;
  concluida: boolean;
}

export interface CreateTarefaRequest {
  descricao: string;
  dataCriacao: number;
  concluida: boolean;
}