import Link from "next/link";
import Image from "next/image";

import { yearInReview2024 } from "../../book-data/2024";
import { Book } from "../types";
import { getCategoryByPathName, getWinnerOfCategory } from "../utils";

const headingStyle =
  "text-3xl sm:text-4xl font-extrabold text-darkblue sm:pt-2";

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const categoryPathName = (await params).category;

  const category = getCategoryByPathName(yearInReview2024, categoryPathName);

  if (!category) {
    return <h1>Fant ikke kategorien</h1>;
  }

  const categoryWinner = getWinnerOfCategory(category);

  return (
    <div className="flex justify-center justify-items-center flex-col min-h-screen w-full">
      <div className="flex justify-center">
        <main className="px-4 sm:px-8 pb-20 max-w-3xl space-y-6">
          <div className="py-2 flex gap-2 text-sm ">
            <Link
              className="hover:underline hover:decoration-2 hover:decoration-red"
              href="/"
            >
              ⌂ fremside
            </Link>
            <p>{`>`}</p>
            <p>{category.name}</p>
          </div>

          <h1 className={headingStyle}>{category.name}</h1>

          <ul className="grid grid-cols-2	md:grid-cols-4 gap-2 sm:gap-4">
            {categoryWinner && (
              <li
                key="li-winner"
                className="flex col-span-2 md:col-span-4 bg-sand ring ring-8 ring-sand items-center space-x-4 mt-6 mb-8"
              >
                <Image
                  src={categoryWinner.cover}
                  width={146}
                  height={222}
                  style={{ height: "auto" }}
                  priority={true}
                  alt={`Bokomslag ${categoryWinner.title}`}
                />
                <div>
                  <h2 className="text-xl sm:text-2xl pb-4 font-bold">
                    Vinner 🎉
                  </h2>
                  <p className="font-semibold">{categoryWinner.title}</p>
                  <p>{categoryWinner.author}</p>
                  <p className="max-sm:text-sm">
                    {Stars(categoryWinner.rating)} ({categoryWinner.rating})
                  </p>
                </div>
              </li>
            )}

            {category.books.map((book: Book) => (
              <li key={book.title}>
                <div className="flex flex-col col-span-1 bg-white p-2 sm:p-2 max-w-40 h-full space-y-auto text-xs space-y-2 justify-between text-center">
                  <Image
                    src={book.cover}
                    width={146}
                    height={219}
                    style={{ height: "200px" }}
                    priority={true}
                    alt={`Bokomslag ${book.title}`}
                    className="object-cover"
                  />
                  <p>
                    {book.title} {/* av {book.author} */}
                  </p>
                  <span className="sm:text-sm">
                    {Stars(book.rating)} ({book.rating})
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}

const Stars = (rating: number) => {
  if (rating < 0 || rating > 5) return;

  const fullStars = "🌕 ".repeat(Math.floor(rating));

  const decimalPart = rating % 1;
  let halfStar = "";
  if (decimalPart >= 0.75) {
    halfStar = "🌖";
  } else if (decimalPart >= 0.5) {
    halfStar = "🌗";
  } else if (decimalPart >= 0.25) {
    halfStar = "🌘";
  }

  return fullStars + halfStar;
};
