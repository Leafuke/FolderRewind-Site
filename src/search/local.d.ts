// Adapter for the worker shipped by the pinned local-search theme.
declare module '@easyops-cn/docusaurus-search-local/dist/client/client/theme/searchByWorker' {
  export type Hit = {
    type: number;
    document: {u: string; h?: string; t: string; s?: string};
    page?: {t: string};
    tokens: string[];
  };
  export function searchByWorker(baseUrl: string, context: string, query: string, limit: number): Promise<Hit[]>;
  export function fetchIndexesByWorker(baseUrl: string, context: string): Promise<void>;
}

declare module '@easyops-cn/docusaurus-search-local/dist/client/client/utils/proxiedGenerated' {
  export class Mark {
    constructor(element: HTMLElement);
    mark(terms: string[], options?: {exclude: string[]}): void;
    unmark(): void;
  }
}
