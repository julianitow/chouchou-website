import type { IArticle } from "../../interfaces";
import axios from "axios";

class ArticleService {
  public token: string = "";

  private readonly path = "/article";
  private readonly basePath = (import.meta as any).env.VITE_API_URL;
  constructor() {}

  async fetchAll(): Promise<IArticle[]> {
    const url = `${this.basePath}${this.path}/all`;
    try {
      return (
        await axios.get<IArticle[]>(url, {
          headers: {
            "content-type": "application/json",
          },
        })
      ).data;
    } catch (err) {
      throw err;
    }
  }

  async fetchImage(id: string): Promise<Uint8Array> {
    const url = `${this.basePath}${this.path}/image?id=${id}`;
    try {
      return (
        await axios.get<Uint8Array>(url, {
          responseType: 'arraybuffer',
        })
      ).data;
    } catch (err) {
      throw err;
    }
  }

  async fetch(id: string): Promise<IArticle> {
    const url = `${this.basePath}${this.path}/${id}`;
    try {
      return (
        await axios.get<IArticle>(url, {
          headers: {
            "content-type": "application/json",
          },
        })
      ).data;
    } catch (err) {
      throw err;
    }
  }
}

export const _ArticleService = new ArticleService();
