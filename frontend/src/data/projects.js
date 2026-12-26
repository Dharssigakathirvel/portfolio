/**
 * Structured Projects & Technical Case Study data.
 *
 * HOW TO ADD REAL PROTOTYPE PHOTOS, DIAGRAMS, OR DEMO VIDEOS:
 * 1. Place your real files inside:
 *      public/assets/projects/<id>/
 *    For example:
 *      public/assets/projects/smart-irrigation/prototype-1.jpg
 *      public/assets/projects/smart-irrigation/circuit-diagram.png
 *      public/assets/projects/smart-irrigation/demo.mp4
 * 2. Populate the matching arrays below:
 *      photos: [{ src: "/assets/projects/smart-irrigation/prototype-1.jpg", alt: "...", caption: "..." }],
 *      assemblyPhotos: [{ src: "...", alt: "...", caption: "..." }],
 *      circuitDiagram: { src: "...", alt: "Circuit diagram", caption: "..." },
 *      blockDiagram: { src: "...", alt: "System block diagram", caption: "..." },
 *      demoVideos: [{ src: "/assets/projects/smart-irrigation/demo.mp4", title: "Live Prototype Demo" }],
 *
 * Note: All technical documentation, photos, diagrams, and videos stay hidden
 * until a visitor clicks the corresponding project card. No stock photos are used.
 */

export const projects = [
  {
    id: "smart-irrigation",
    illustration: "smart-irrigation",
    title: "Smart Irrigation 🌱",
    type: "IoT Project",
    isHardware: true,
    desc: "Automated irrigation system using soil moisture sensors and ESP32, with real-time monitoring via the Blynk dashboard.",
    tech: ["ESP32", "Sensors", "Blynk", "Embedded C"],
    overview: {
      problem:
        "Manual irrigation often leads to over-watering or under-watering, wasting water and negatively affecting plant health when soil moisture isn't continuously tracked.",
      solution:
        "An ESP32-based automated irrigation system that reads real-time soil moisture sensor data and provides remote monitoring and control through the Blynk dashboard.",
      objectives: [
        "Continuously monitor soil moisture levels using embedded sensors.",
        "Automate irrigation control based on moisture thresholds.",
        "Provide live telemetry and status visibility on the Blynk IoT dashboard.",
      ],
    },
    technical: {
      microcontrollers: ["ESP32"],
      sensors: ["Soil Moisture Sensors"],
      components: [],
      software: ["Embedded C", "Blynk"],
      architectureNote:
        "Soil moisture readings are sampled by the ESP32 microcontroller in Embedded C and streamed to the Blynk dashboard for real-time monitoring.",
      circuitDiagram: null,
      blockDiagram: null,
    },
    implementation: {
      photos: [],
      assemblyPhotos: [],
      testingNotes: "",
      demoVideos: [],
      challenges: [],
    },
    results: {
      outcomes:
        "Built as an automated IoT irrigation prototype with live moisture monitoring via Blynk. Presented in a national-level engineering symposium paper presentation (3rd Prize at Vivere, Kongu Engineering College).",
      testingResults: "",
      limitations: "",
      futureImprovements: "",
    },
  },
  {
    id: "dog-detection-system",
    illustration: "dog-detection-system",
    title: "Dog Detection System 🐕",
    type: "Embedded System",
    isHardware: true,
    desc: "Safety detection system using embedded vision and ultrasonic sensors to identify and alert on animal proximity.",
    tech: ["ESP32-CAM", "Sensors", "Embedded C"],
    overview: {
      problem:
        "Unexpected proximity of stray animals in sensitive or restricted areas poses safety concerns for people and traffic without early detection.",
      solution:
        "An embedded safety detection prototype combining embedded vision (ESP32-CAM) with ultrasonic proximity sensing to identify nearby animals and trigger alerts.",
      objectives: [
        "Detect nearby movement/proximity using ultrasonic sensing.",
        "Incorporate embedded vision via ESP32-CAM for animal identification.",
        "Generate timely alerts when proximity conditions are met.",
      ],
    },
    technical: {
      microcontrollers: ["ESP32-CAM"],
      sensors: ["Ultrasonic Sensors"],
      components: [],
      software: ["Embedded C"],
      architectureNote:
        "Ultrasonic sensors monitor distance while the ESP32-CAM module supports embedded vision-based detection and alerting logic programmed in Embedded C.",
      circuitDiagram: null,
      blockDiagram: null,
    },
    implementation: {
      photos: [],
      assemblyPhotos: [],
      testingNotes: "",
      demoVideos: [],
      challenges: [],
    },
    results: {
      outcomes: "",
      testingResults: "",
      limitations: "",
      futureImprovements: "",
    },
  },
  {
    id: "aquavolt",
    featured: true,
    status: "R&D Prototype · Ongoing Research",
    illustration: "aquavolt",
    title: "AquaVolt 💧",
    type: "Featured R&D Project",
    isHardware: true,
    desc: "Research on harvesting electrical energy from atmospheric moisture — exploring piezoelectric and hygroscopic materials.",
    tech: ["Arduino", "ESP32", "BQ25504 Energy IC", "Research"],
    overview: {
      problem:
        "Low-power sensors and remote embedded nodes need sustainable, ambient energy sources that can supplement or reduce reliance on conventional batteries.",
      solution:
        "An R&D exploration into harvesting electrical energy from atmospheric moisture using piezoelectric and hygroscopic materials paired with ultra-low-power energy harvesting circuitry.",
      objectives: [
        "Explore piezoelectric and hygroscopic materials for moisture-based energy harvesting.",
        "Evaluate power conditioning and storage using the BQ25504 energy harvesting IC.",
        "Interface measurement and monitoring hardware with Arduino and ESP32.",
      ],
    },
    technical: {
      microcontrollers: ["Arduino", "ESP32"],
      sensors: [],
      components: ["BQ25504 Energy IC", "Piezoelectric & hygroscopic material setups"],
      software: [],
      architectureNote:
        "Ambient energy harvesting research connecting moisture-responsive materials to the BQ25504 energy harvesting IC, with Arduino and ESP32 used for monitoring and evaluation.",
      circuitDiagram: null,
      blockDiagram: null,
    },
    implementation: {
      photos: [],
      assemblyPhotos: [],
      testingNotes: "",
      demoVideos: [],
      challenges: [],
    },
    results: {
      outcomes: "",
      testingResults: "",
      limitations: "",
      futureImprovements: "",
    },
  },
  {
    id: "edubridge",
    illustration: "edubridge",
    title: "EduBridge 🎓",
    type: "Full Stack",
    isHardware: false,
    desc: "Scholarship discovery platform connecting students to funding opportunities with smart filtering and alerts.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    overview: {
      problem:
        "Students often miss relevant scholarship and funding opportunities because listings are scattered across portals without personalized filtering.",
      solution:
        "A full-stack scholarship discovery web application that connects students to funding opportunities with smart filtering and alerts.",
      objectives: [
        "Centralise scholarship listings in a clean, searchable interface.",
        "Help students narrow down opportunities with smart filtering.",
        "Support timely alerts for relevant funding opportunities.",
      ],
    },
    technical: {
      microcontrollers: [],
      sensors: [],
      components: [],
      software: ["React", "Node.js", "Express", "MongoDB"],
      architectureNote:
        "MERN stack web platform with a React frontend, Node.js/Express REST API backend, and MongoDB database.",
      circuitDiagram: null,
      blockDiagram: null,
    },
    implementation: {
      photos: [],
      assemblyPhotos: [],
      testingNotes: "",
      demoVideos: [],
      challenges: [],
    },
    results: {
      outcomes: "",
      testingResults: "",
      limitations: "",
      futureImprovements: "",
    },
  },
  {
    id: "banking-app",
    illustration: "banking-app",
    title: "Banking App 💳",
    type: "MERN Application",
    isHardware: false,
    desc: "Secure banking simulation with user authentication, transaction history, and real-time balance management.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    overview: {
      problem:
        "Understanding end-to-end authentication, ledger consistency, and responsive balance updates requires realistic full-stack banking workflows.",
      solution:
        "A MERN stack banking simulation featuring user authentication, transaction history tracking, and real-time balance management.",
      objectives: [
        "Implement secure user authentication flows.",
        "Track and display structured transaction histories.",
        "Manage account balances accurately in real time.",
      ],
    },
    technical: {
      microcontrollers: [],
      sensors: [],
      components: [],
      software: ["React", "Node.js", "Express", "MongoDB"],
      architectureNote:
        "MERN stack application integrating a React client UI with Express/Node.js APIs and MongoDB persistence.",
      circuitDiagram: null,
      blockDiagram: null,
    },
    implementation: {
      photos: [],
      assemblyPhotos: [],
      testingNotes: "",
      demoVideos: [],
      challenges: [],
    },
    results: {
      outcomes: "",
      testingResults: "",
      limitations: "",
      futureImprovements: "",
    },
  },
];
