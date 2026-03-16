import Link from "next/link";
import { yearInReview2024 } from "../book-data/2024";
import { Category } from "./types";

const buttonStyle =
  "border rounded-md border-darkblue p-4 bg-blue active:bg-darkblue active:text-white active:border-white hover:bg-white my-12";

export default function Home() {
  return (
    <div className="flex flex-auto flex-col min-h-screen gap-16 w-full">
      <div className="flex justify-center ">
        <main className="pt-8 px-8 pb-20 sm:px-20 max-w-3xl">
          <ul className="flex flex-wrap flex-col justify-center items-center sm:flex-row gap-8">
            {/* Display categories and link to category page */}
            {yearInReview2024.categories.map((category: Category) => (
              <li key={category.id} className="pb-6">
                <Link
                  className={buttonStyle}
                  href={encodeURI(category.pathName)}
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-6 text-center">
            <span className="text-red">{yearInReview2024.name}</span> leste{" "}
            <span className="font-bold underline decoration-wavy decoration-sand">
              {yearInReview2024.bookCount} bøker
            </span>{" "}
            i {yearInReview2024.year}.
          </p>
        </main>
      </div>
    </div>
  );
}
