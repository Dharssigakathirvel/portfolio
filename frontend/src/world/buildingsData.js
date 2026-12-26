/**
 * Magical Academy Grounds Layout — Stage 1 (Outdoor World & Enchanted Atlas)
 *
 * Connected highland estate featuring a central Great Academy Keep,
 * Highland Lake, Waterfall & Stone Arch Bridge, winding cobblestone paths,
 * and EXACTLY FOUR distinct magical destinations:
 *   1. Library — The Grand Archive
 *   2. Music School — The Conservatory
 *   3. Cosmos — The Celestial Observatory
 *   4. Poetry School — The Writers' Tower
 */

export const ACADEMY_KEEP = {
  x: 0.0,
  z: -14.0,
  elevation: 5.4,
};

export const LAKE_CONFIG = {
  x: 3.5,
  z: 10.5,
  radiusX: 11.5,
  radiusZ: 6.2,
  waterY: 0.35,
};

export const WATERFALL_CONFIG = {
  x: -21.5,
  z: 5.8,
  topY: 9.2,
  poolY: 0.35,
};

export const BRIDGE_CONFIG = {
  x: -7.5,
  z: 9.2,
  angle: 0.32,
};

/** Scenic golden-hour third-person overlook framing the entire estate, lake, keep & all 4 wings. */
export const GROUNDS_CAMERA = {
  pos: [0.5, 19.2, 48.0],
  target: [-0.8, 3.8, -4.0],
};

/** Cobblestone pathways connecting the courtyard gate, bridge, lakeside & all 4 destinations. */
export const PATH_BRANCHES = [
  // Main approach road climbing from southern meadow past the lake & bridge to the Keep courtyard
  {
    id: "main-approach",
    width: 2.35,
    points: [
      [-12.0, 26.0],
      [-9.8, 17.5],
      [-7.5, 9.2],
      [-3.5, 0.5],
      [0.0, -5.8],
    ],
  },
  // West courtyard trail to The Grand Archive (Library)
  {
    id: "to-library",
    width: 2.1,
    points: [
      [-2.2, -4.2],
      [-8.5, -2.5],
      [-15.2, -4.2],
      [-18.8, -7.0],
    ],
  },
  // East lakeside promenade to The Conservatory (Music School)
  {
    id: "to-music",
    width: 2.05,
    points: [
      [2.2, -4.2],
      [9.5, -1.8],
      [15.8, 2.2],
      [18.5, 5.2],
    ],
  },
  // Winding cliffside hill path climbing up behind the Keep to The Celestial Observatory (Cosmos)
  {
    id: "to-cosmos",
    width: 1.85,
    points: [
      [3.5, -6.5],
      [11.8, -9.2],
      [16.8, -14.2],
      [18.5, -18.5],
    ],
  },
  // Quiet meadow & willow trail to The Writers' Tower (Poetry School)
  {
    id: "to-poetry",
    width: 1.8,
    points: [
      [-8.6, 8.2],
      [-14.5, 11.2],
      [-19.0, 14.5],
    ],
  },
  // Garden path curving along the front of the Keep courtyard
  {
    id: "courtyard-arc",
    width: 2.2,
    points: [
      [-9.5, -4.8],
      [-4.0, -5.8],
      [0.0, -6.0],
      [4.5, -5.6],
      [10.2, -5.2],
    ],
  },
];

export const BUILDINGS_DATA = [
  {
    id: "library",
    type: "library",
    name: "Library",
    subtitle: "The Grand Archive",
    section: "The Grand Archive",
    //shortDesc: "Warm sandstone gothic library overlooking the west garden.",
    accent: "#d4a853",
    x: -19.2,
    z: -7.5,
    faceX: -3.0,
    faceZ: -2.0,
    padRadius: 6.4,
    camDist: 14.5,
    camHeight: 4.4,
    markerHeight: 11.2,
    atlas: { x: 22, y: 40, route: "M 50 42 C 40 44, 31 44, 24 41" },
  },
  {
    id: "music",
    type: "music",
    name: "Music School",
    subtitle: "The Conservatory",
    section: "The Conservatory",
    //shortDesc: "Sunlit limestone & copper-domed music hall by the lake.",
    accent: "#5b8ec9",
    x: 19.2,
    z: 5.5,
    faceX: 4.5,
    faceZ: 8.5,
    padRadius: 6.2,
    camDist: 14.2,
    camHeight: 4.0,
    markerHeight: 9.8,
    atlas: { x: 77, y: 61, route: "M 53 45 C 62 50, 69 54, 75 60" },
  },
  {
    id: "cosmos",
    type: "cosmos",
    name: "Cosmos",
    subtitle: "The Celestial Observatory",
    section: "Celestial Observatory",
    //shortDesc: "Stone hilltop tower crowned with a bronze astronomical dome.",
    accent: "#8b72c9",
    x: 19.5,
    z: -19.5,
    faceX: 4.0,
    faceZ: -8.0,
    padRadius: 5.8,
    camDist: 14.2,
    camHeight: 4.8,
    markerHeight: 12.2,
    atlas: { x: 76, y: 28, route: "M 54 39 C 62 35, 69 32, 74 29" },
  },
  {
    id: "poetry",
    type: "poetry",
    name: "Poetry School",
    subtitle: "The Writers' Tower",
    section: "The Writers' Tower",
   // shortDesc: "Slender honey-stone literary tower beside the waterfall meadow.",
    accent: "#d4956a",
    x: -19.8,
    z: 15.0,
    faceX: -7.0,
    faceZ: 10.5,
    padRadius: 5.4,
    camDist: 13.8,
    camHeight: 4.4,
    markerHeight: 12.6,
    atlas: { x: 24, y: 72, route: "M 42 56 C 36 62, 30 67, 26 71" },
  },
];
