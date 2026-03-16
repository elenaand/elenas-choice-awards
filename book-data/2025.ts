import { YearInReview } from "../app/types";

const nonFiction = [
  {
    title: "Psykolog med sovepose",
    author: "Johanne S. Refseth",
    rating: 3.5,
    cover: "/covers/pms.png",
    winner: false,
  },
];

const otherFiction = [
  {
    title: "The Sun and Her Flowers",
    author: "Rupi Kaur",
    rating: 3.75,
    cover: "/covers/tsahf.png",
    winner: false,
  },
];

const fantasy = [
  {
    title: "Aasta Hansteen og jakten på søsterskapet",
    author: "Marta Breen og Jenny Jordahl",
    rating: 4,
    cover: "/covers/ahojps.png",
    winner: false,
  },
];

export const yearInReview2024: YearInReview = {
  name: "Elena",
  bookCount: 21,
  year: 2024,
  categories: [
    {
      name: "Non-fiction ",
      pathName: "non-fiction",
      id: "1",
      books: nonFiction,
    },
    {
      name: "Fantasy",
      pathName: "fantasy",
      id: "2",
      books: fantasy,
    },
    {
      name: "Annen skjønnlitteratur",
      pathName: "other-fiction",
      id: "3",
      books: otherFiction,
    },
  ],
};
