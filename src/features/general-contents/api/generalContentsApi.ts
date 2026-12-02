import type { GeneralContent } from "../types/generalContent";

const API_URL = import.meta.env.VITE_API_URL;

export const generalContentsApi = {
  async get(): Promise<GeneralContent | null> {
    if (!API_URL) {
      throw new Error("A variável VITE_API_URL não foi configurada.");
    }

    const response = await fetch(
      `${API_URL.replace(/\/$/, "")}/public/general-contents`,
    );

    if (!response.ok) {
      throw new Error("Não foi possível carregar os conteúdos gerais.");
    }

    const data = (await response.json()) as
      | GeneralContent
      | GeneralContent[]
      | null;

    if (Array.isArray(data)) {
      return data[0] ?? null;
    }

    return data;
  },
};
