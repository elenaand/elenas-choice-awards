export interface Book {
  title: string;
  author: string;
  rating: number;
  cover: string;
  winner: boolean;
}

export interface Category {
  name: string;
  pathName: string;
  id: string;
  books: Book[];
}

export interface YearInReview {
  name: string;
  bookCount: number;
  year: number;
  categories: Category[];
}
