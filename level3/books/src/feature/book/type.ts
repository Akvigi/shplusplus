export interface SearchBookData {}
export interface BookData extends SearchBookData {}
export interface CreateBookDataParams {}
export interface BookSearch {
  offset: number;
  search?: string;
  author?: string;
  year?: number;
}
