import { Tarefa, CreateTarefaRequest } from "@/types/tarefa";

const API_BASE_URL = "https://68cc8d71716562cf5077c433.mockapi.io/api/v1/Tarefa";

export const tarefaService = {
  async getAll(): Promise<Tarefa[]> {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error("Erro ao buscar tarefas");
    }
    return response.json();
  },

  async create(tarefa: CreateTarefaRequest): Promise<Tarefa> {
    const response = await fetch(API_BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tarefa),
    });
    if (!response.ok) {
      throw new Error("Erro ao criar tarefa");
    }
    return response.json();
  },

  async update(id: string, tarefa: Partial<Tarefa>): Promise<Tarefa> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(tarefa),
    });
    if (!response.ok) {
      throw new Error("Erro ao atualizar tarefa");
    }
    return response.json();
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Erro ao deletar tarefa");
    }
  },
};