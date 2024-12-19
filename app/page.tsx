import Link from "next/link";
import { yearInReview } from "../book-data/2024";
import { Category } from "./types";

export default function Home() {
  return (
    <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
      {yearInReview.name}´s Readers Choice 2024
      <ul>
        {yearInReview.categories.map((category: Category) => (
          <li key={category.id} className="underline hover:font-bold list-disc">
            <Link href={encodeURI(category.pathName)}>{category.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
