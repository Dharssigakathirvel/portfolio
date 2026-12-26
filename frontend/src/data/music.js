/**
 * Dharssiga's Music School — Editable Playlist Categories
 *
 * NOTE: No copyrighted audio files are bundled and nothing autoplays.
 * Add optional external listening URLs (Spotify / YouTube) anytime below.
 */

export const musicCategories = [
  {
    id: "tamil",
    title: "Tamil",
    accent: "#d4956a",
    description: "Favourite Tamil tracks and melodies.",
    songs: [
      { id: "luk-sahana", title: "Luk Sahana", artist: "", link: "" },
      { id: "pesamale", title: "Pesamale", artist: "SIRIXANDER", link: "" },
    ],
  },
  {
    id: "bts",
    title: "BTS",
    accent: "#8b72c9",
    description: "BTS favourites starting with Magic Shop.",
    songs: [
      { id: "magic-shop", title: "Magic Shop", artist: "BTS", link: "" },
    ],
    emptyHint: "Add more BTS favourites anytime in src/data/music.js.",
  },
  {
    id: "txt-enhypen",
    title: "TXT & ENHYPEN",
    accent: "#5b8ec9",
    description: "Starting songs — ready to grow as you explore more tracks.",
    songs: [],
    emptyHint: "Add your starting TXT and ENHYPEN songs inside src/data/music.js.",
  },
  {
    id: "blackpink",
    title: "BLACKPINK",
    accent: "#c9748b",
    description: "Favourite songs collection.",
    songs: [],
    emptyHint: "Add your favourite BLACKPINK songs inside src/data/music.js.",
  },
  {
    id: "hindi",
    title: "Hindi",
    accent: "#d4a853",
    description: "Soulful Hindi favourites.",
    songs: [
      { id: "ye-tune-kya-kiya", title: "Ye Tune Kya Kiya", artist: "", link: "" },
      { id: "vaaste", title: "Vaaste", artist: "", link: "" },
    ],
    emptyHint: "Add more Hindi favourites anytime in src/data/music.js.",
  },
];
