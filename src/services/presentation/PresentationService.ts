import type { IPresentation } from "../../interfaces";
import axios from "axios";

class PresentationService {
  public token: string = "";

  private readonly path = "/home/presentation";
  private readonly basePath = (import.meta as any).env.VITE_API_URL;
  constructor() {}

  async fetch(): Promise<IPresentation> {
    const url = `${this.basePath}${this.path}/get`;
    try {
      return (
        await axios.get<IPresentation>(url, {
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
}

export const _PresentationService = new PresentationService();
