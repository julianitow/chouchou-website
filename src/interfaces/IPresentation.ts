import type { IFile } from "./IFile";

export interface IPresentation {
    id?: string;
    title: string;
    content: string;
    quote: string;
    image: IFile;
}

export function isValidPresentation(content: any): boolean {
    return content.title !== undefined 
        && content.content !== undefined
        && content.quote !== undefined
        && content.image !== undefined;
}