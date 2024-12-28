import { IFile } from "./IFile";

export interface IAbility {
  id?: string;
  name: string;
  content: string;
  image: IFile;
}
