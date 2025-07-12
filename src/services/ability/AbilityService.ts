import type { IAbility } from "../../interfaces";
import axios from "axios";

class AbilityService {
  public token: string = "";

  private readonly path = "/home/abilities";
  private readonly basePath = (import.meta as any).env.VITE_API_URL;
  constructor() {}

  async fetchAll(sorted: boolean = false): Promise<IAbility[]> {
    const url = `${this.basePath}${this.path}/all`;
    try {
      const data = (
        await axios.get<IAbility[]>(url, {
          headers: {
            "content-type": "application/json",
          },
        })
      ).data;
      return sorted ? data.reverse() : data;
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

  async fetch(name: string): Promise<IAbility> {
    const url = `${this.basePath}${this.path}/${name}`;
    try {
      return (
        await axios.get<IAbility>(url, {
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

export const _AbilityService = new AbilityService();
