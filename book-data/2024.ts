import { YearInReview } from "../app/types";

const nonFictionAndPoetryBooks = [
  {
    title: "Psykolog med sovepose",
    author: "Johanne S. Refseth",
    rating: 3.5,
    cover: "/covers/pms.png",
    winner: false,
  },
  {
    title: "Maskiner som tenker",
    author: "Inga Strümke",
    rating: 5,
    cover: "/covers/mst.png",
    winner: true,
  },
  {
    title: "Aasta Hansteen og jakten på søsterskapet",
    author: "Marta Breen og Jenny Jordahl",
    rating: 4,
    cover: "/covers/ahojps.png",
    winner: false,
  },
  {
    title: "The Sun and Her Flowers",
    author: "Rupi Kaur",
    rating: 3.75,
    cover: "/covers/tsahf.png",
    winner: false,
  },
];

const nonNorwegianOrAmericanBooks = [
  {
    title: "The Sun and Her Flowers",
    author: "Rupi Kaur",
    rating: 3.75,
    cover: "/covers/tsahf.png",
    winner: false,
  },
  {
    title: "Ariadne (England)",
    author: "Jennifer Saint",
    rating: 3,
    cover: "/covers/ariadne.png",
    winner: false,
  },
  {
    title: "Emily Wilde’s Encyclopedia of Faeries (Canada)",
    author: "Heather Fawcett ",
    rating: 4.75,
    cover: "/covers/eweof.png",
    winner: true,
  },
  {
    title: "En liten detalj (Palestina)",
    author: "Adania Shibli, oversetter: Oda Myran Winsnes",
    rating: 4.75,
    cover: "/covers/eld.png",
    winner: false,
  },
];

const comicBooks = [
  {
    title: "Aasta Hansteen og jakten på søsterskapet",
    author: "Marta Breen og Jenny Jordahl",
    rating: 4,
    cover: "/covers/ahojps.png",
    winner: false,
  },
  {
    title: "Grip den føkkings dagen",
    author: "Kjersti Synneva Moen",
    rating: 5,
    cover: "/covers/gdfd.png",
    winner: true,
  },
  {
    title: "Ubesvart Anrop",
    author: "Nora Dåsnes",
    rating: 4,
    cover: "/covers/ua.png",
    winner: false,
  },
];

const fantasyYAMiddlegradeBooks = [
  {
    title: "Silver in the Bone",
    author: "Alexandra Bracken",
    rating: 4,
    cover: "/covers/sitb.png",
    winner: false,
  },
  {
    title: "The Raven Boys (re-read)",
    author: "Maggie Stiefwater",
    rating: 4.5,
    cover: "/covers/trb.png",
    winner: true,
  },
  {
    title: "Wrath of the Triple Godess",
    author: "Rick Riordan",
    rating: 3,
    cover: "/covers/wottg.png",
    winner: false,
  },
];

const fantasyAdultParanormalBooks = [
  {
    title: "Can’t Spell Treason Without Tea",
    author: "",
    rating: 3.75,
    cover: "/covers/cstwt.png",
    winner: false,
  },
  {
    title: "Ariadne (England)",
    author: "Jennifer Saint",
    rating: 3,
    cover: "/covers/ariadne.png",
    winner: false,
  },
  {
    title: "Emily Wilde’s Encyclopedia of Faeries (Canada)",
    author: "Heather Fawcett ",
    rating: 4.75,
    cover: "/covers/eweof.png",
    winner: false,
  },
  {
    title: "A Sorceress Comes to Call",
    author: "T. Kingfisher",
    rating: 4.25,
    cover: "/covers/asctc.png",
    winner: true,
  },
];

const fantasyAdultBooks = [
  {
    title: "Oathbringer",
    author: "Brandon Sanderson",
    rating: 4.5,
    cover: "/covers/oathbringer.png",
    winner: false,
  },
  {
    title: "Dawnshard",
    author: "Brandon Sanderson",
    rating: 4,
    cover: "/covers/dawnshard.png",
    winner: false,
  },
  {
    title: "The Shadow of the Gods",
    author: "John Gwynne",
    rating: 3.5,
    cover: "/covers/tsotg.png",
    winner: false,
  },
  {
    title: "Rythm of War",
    author: "Brandon Sanderson",
    rating: 4.25,
    cover: "/covers/row.png",
    winner: false,
  },
  {
    title: "The Final Empire (Mistborn) (re-read)",
    author: "Brandon Sanderson",
    rating: 5,
    cover: "/covers/tfe.png",
    winner: true,
  },
  {
    title: "The Well of Ascension (re-read)",
    author: "Brandon Sanderson",
    rating: 4.5,
    cover: "/covers/twoa.png",
    winner: false,
  },
  {
    title: "The Hero of Ages (re-read)",
    author: "Brandon Sanderson",
    rating: 3.75,
    cover: "/covers/thoa.png",
    winner: false,
  },
  {
    title: "The Alloy of Law",
    author: "Brandon Sanderson",
    rating: 4.25,
    cover: "/covers/taol.png",
    winner: false,
  },
  {
    title: "The Shadows of Self",
    author: "Brandon Sanderson",
    rating: 4,
    cover: "/covers/sos.png",
    winner: false,
  },
  {
    title: "The Bands of Mourning",
    author: "Brandon Sanderson",
    rating: 4.25,
    cover: "/covers/tbom.png",
    winner: false,
  },
  {
    title: "Mistborn: Secret History",
    author: "Brandon Sanderson",
    rating: 4.25,
    cover: "/covers/msh.png",
    winner: false,
  },
];

export const yearInReview2024: YearInReview = {
  name: "Elena",
  bookCount: 21,
  year: 2024,
  categories: [
    {
      name: "Non-fiction & poetry",
      pathName: "non-fiction-poetry",
      id: "1",
      books: nonFictionAndPoetryBooks,
    },
    {
      name: "Ikke fra norge eller USA",
      pathName: "non-no-am-authors",
      id: "2",
      books: nonNorwegianOrAmericanBooks,
    },
    {
      name: "Grafiske romaner",
      pathName: "comics",
      id: "3",
      books: comicBooks,
    },
    {
      name: "Fantasy - Barn og Ungdom",
      pathName: "fantasy-ya-middlegrade",
      id: "4",
      books: fantasyYAMiddlegradeBooks,
    },
    {
      name: "Fantasy Paranormal",
      pathName: "fantasy-paranorman",
      id: "5",
      books: fantasyAdultParanormalBooks,
    },
    {
      name: "Fantasy",
      pathName: "fantasy",
      id: "6",
      books: fantasyAdultBooks,
    },
  ],
};
