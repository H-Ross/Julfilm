// ===== EDIT YOUR MOVIES HERE =====
// One line per day (first line = Day 1).
//   title:  movie name
//   where:  where to watch (Netflix, Disney+ ...)
//   poster: picture file name. Put the picture in the "public/posters" folder,
//           then write e.g. poster: "/posters/day1.jpg". Leave it out to use the example picture.
export type Movie = { title: string; where: string; poster?: string; watchUrl?: string };
export const MOVIES: Movie[] = [
  { title: "The Holiday Calendar", where: "Netflix", poster: "/posters/1_theHolidayCalendar.jpg"},
  { title: "The Holiday", where: "Netflix", poster: "/posters/2_theHoliday.jpg" },
  { title: "Holidate", where: "Netflix", poster: "/posters/3_Holidate.jpg" },
  { title: "The Christmas Chronicles", where: "Netflix", poster: "/posters/4_ChristmasChronicles.jpg" },
  { title: "Rudolph the Red-Nosed Reindeer", where: "Click Here", poster: "/posters/5_Rudolf.jpg", watchUrl: "https://www.youtube.com/watch?v=6BgmlAoAd7M" },
  { title: "How the Grinch Stole Christmas", where: "Disney+", poster: "/posters/6_Grinch.jpg" },
  { title: "Christmas at the Plaza", where: "HBO MAX", poster: "/posters/7_ChristmasatthePlaza.jpg" },
  { title: "Holiday in the Wild", where: "Netflix", poster: "/posters/8_HolidayInTheWild.jpg" },
  { title: "The Muppet Christmas Carol", where: "Disney+", poster: "/posters/9_Mupparnas julsaga.jpg" },  
  { title: "A Dog's Perfect Christmas", where: "Netflix", poster: "/posters/10_Adogsperfectchristmas.jpg" },
  { title: "Noelle", where: "Disney+", poster: "/posters/11_Noelle.jpg" },
  { title: "The Santa Clause", where: "Disney+", poster: "/posters/12_theSantaClause.jpg" },
  { title: "Love Actually", where: "SVTplay", poster: "/posters/13_LoveActually.jpg" },
  { title: "I'll Be Home for Christmas", where: "Netflix", poster: "/posters/14_JagKommerHemIgenTillJul.jpg" },
  { title: "Die Hard", where: "Disney+", poster: "/posters/15_DieHard.jpg" },
  { title: "Christmas with the Kranks", where: "Click Here", poster: "/posters/16_ChristmaswiththeKranks.jpg", watchUrl: "https://www.bilibili.tv/en/video/4797724904265728" },
  { title: "Operation Christmas Drop", where: "Netflix", poster: "/posters/17_OperationChristmasDrop.jpg" },
  { title: "Tomten är far till alla barnen", where: "Netflix", poster: "/posters/18_tomtenArFar.jpg" },
  { title: "Ebenezer", where: "Filmstaden", poster: "/posters/19_Ebenezer.jpg" },
  { title: "Fanny och Alexander", where: "SVTplay", poster: "/posters/20_FannyoAlexander.jpg" },
  { title: "It's a Wonderful Life", where: "Click Here", poster: "/posters/21_ItsaWonderfulLife.jpg", watchUrl: "https://alugha.com/videos/2807be50-50de-11eb-9e74-f50b17c59cf0?lang=eng"},
  { title: "Office Christmas Party", where: "Netflix", poster: "/posters/22_OfficeChristmasParty.jpg" },
  { title: "A Christmas Carol", where: "Disney+", poster: "/posters/23_AChristmasCarol.jpg" },
  { title: "Karl-Bertil Jonssons Julafton", where: "Netflix", poster: "/posters/24_KarlBertilJonsson.jpg" },
];
