import Link from "next/link";
import Image from "next/image";

import { yearInReview } from "../../book-data/2024";
import { Book } from "../types";
import { getCategoryByPathName, getWinnerOfCategory } from "../utils";

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const categoryPathName = (await params).category;

  const category = getCategoryByPathName(yearInReview, categoryPathName);

  if (!category) {
    return <h1>Fant ikke kategorien</h1>;
  }

  const categoryWinner = getWinnerOfCategory(category);

  return (
    <div>
      <Link href="/">🔙 gå tilbake</Link>
      <h1>Category: {category.name}</h1>
      <div>
        <h1>Vinner: {categoryWinner?.title} gakk</h1>
      </div>
      <ul>
        {category.books.map((book: Book) => (
          <li key={book.title} className="list-disc">
            {book.title} av {book.author}
            {book.winner && <span className="text-green-700"> VINNER!</span>}
            <span>{book.rating} ⭐️</span> {/* // fill (x * 5 / 100 %) */}
            <Image
              src={book.cover}
              width={100}
              height={250}
              alt={`Bokomslag ${book.title}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
