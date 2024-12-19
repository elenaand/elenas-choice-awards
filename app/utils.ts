import { Category, YearInReview } from "./types";

export function getCategoryByPathName(
  data: YearInReview,
  categoryPathName: string
) {
  console.log("cat", categoryPathName);
  return data.categories.find(
    (category: Category) => category.pathName === categoryPathName
  );
}

export function getWinnerOfCategory(category: Category) {
  if (!category) {
    return;
  }

  const winner = category.books.find((book) => book.winner === true);

  return winner;
}
