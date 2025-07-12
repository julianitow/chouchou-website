import { IFile } from "../interfaces";

export namespace Utils {
  export function toImage(file: IFile): string {
    const arrayBuffer = new Uint8Array((file.content as any).data);
    const filenameSplit = file.name.split(".");
    const imageFormat = filenameSplit[filenameSplit.length - 1];
    return bufferToImage(arrayBuffer, imageFormat);
  }

  export function bufferToImage(arrayBuffer: Uint8Array, imageFormat: string): string {
    const blob = new Blob([arrayBuffer], { type: `image/${imageFormat}` });
    return URL.createObjectURL(blob);
  }
}
