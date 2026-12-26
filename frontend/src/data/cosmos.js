/**
 * Celestial Observatory — Educational Astronomical Reference Data
 *
 * Strictly factual, educational astronomy entries (no personal astronomy achievements invented).
 * You can expand or edit these celestial objects anytime below.
 */

export const cosmosObjects = [
  {
    id: "sun",
    name: "The Sun",
    type: "G-type Main-Sequence Star",
    distance: "1 AU (~149.6 million km from Earth)",
    color: "#f4b956",
    summary:
      "The star at the center of our Solar System, containing 99.86% of its total mass. Nuclear fusion in its core converts hydrogen into helium, radiating the light and warmth that sustain life on Earth.",
    fact: "Sunlight takes about 8 minutes and 20 seconds to travel from the Sun's surface to Earth.",
  },
  {
    id: "earth",
    name: "Earth",
    type: "Terrestrial Planet",
    distance: "1 AU from the Sun",
    color: "#4a8ac2",
    summary:
      "The third planet from the Sun and the only known world harboring liquid surface water and life. Its tilted axis (23.4°) creates our yearly cycle of seasons.",
    fact: "Earth's protective magnetic field shields the atmosphere from the solar wind.",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    type: "Gas Giant",
    distance: "5.2 AU from the Sun",
    color: "#c89d72",
    summary:
      "The largest planet in our Solar System, composed mostly of hydrogen and helium. Its banded cloud tops include the Great Red Spot, a persistent storm larger than Earth.",
    fact: "Jupiter has 95 officially recognized moons, including the four large Galilean moons discovered in 1610.",
  },
  {
    id: "saturn",
    name: "Saturn",
    type: "Gas Giant",
    distance: "9.5 AU from the Sun",
    color: "#d4bc84",
    summary:
      "Famous for its extensive ring system made of billions of ice and rock particles. Saturn is less dense than liquid water on average.",
    fact: "Its main rings span roughly 282,000 km wide yet are often less than 100 meters thick.",
  },
  {
    id: "orion",
    name: "Orion Constellation",
    type: "Constellation",
    distance: "Stars range ~243 to ~2,000 light-years away",
    color: "#9db7e0",
    summary:
      "One of the most recognizable constellations in the night sky, identified by the three bright aligned stars of Orion's Belt (Alnitak, Alnilam, and Mintaka) and the red supergiant Betelgeuse.",
    fact: "The Orion Nebula (M42), visible just below the belt, is one of the closest active star-forming regions to Earth.",
  },
  {
    id: "polaris",
    name: "Polaris (North Star)",
    type: "Triple Star System (Cepheid Variable)",
    distance: "~433 light-years from Earth",
    color: "#e6eef8",
    summary:
      "Located in the constellation Ursa Minor very close to Earth's northern celestial pole, Polaris has guided travelers and navigators for centuries because it appears nearly stationary in the northern sky.",
    fact: "Due to Earth's axial precession, Polaris will slowly drift away from the celestial pole over thousands of years.",
  },
];

// Kept for backward compatibility if any file imports cosmosEntries
export const cosmosEntries = cosmosObjects;
