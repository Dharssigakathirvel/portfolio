export const guideSections = [
  {
    id: "home",
    label: "Home",
    href: "#home",
    message:
      "Hey! I'm Dharssiga. Welcome to my little corner of technology!",
    pose: "welcome",
    showInMenu: true,
  },
  {
    id: "about",
    label: "About",
    href: "#about",
    message:
      "Here's a little about my journey in Electrical and Electronics Engineering, my interests and the technologies I'm exploring.",
    pose: "point",
    showInMenu: true,
  },
  {
    id: "skills",
    label: "Skills",
    href: "#skills",
    message:
      "These are the tools and technologies I work with, from embedded systems and microcontrollers to software development.",
    pose: "point",
    showInMenu: true,
  },
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
    message:
      "Here's where ideas turn into working prototypes. Explore some of my hardware and software projects!",
    pose: "excited",
    showInMenu: true,
  },
  {
    id: "academic",
    label: "Academic",
    href: "#academic",
    message:
      "Here's a glimpse of my academic journey, learning milestones and technical development.",
    pose: "point",
    showInMenu: true,
  },
  {
    id: "achievements",
    label: "Achievements",
    href: "#achievements",
    message:
      "These are some of the competitions, recognitions and milestones I've worked towards.",
    pose: "excited",
    showInMenu: true,
  },
  {
    id: "leadership",
    label: "Leadership",
    href: "#leadership",
    message:
      "Beyond academics, I've also taken up responsibilities in innovation, entrepreneurship and departmental activities.",
    pose: "point",
    showInMenu: true,
  },
  {
    id: "research",
    label: "Research",
    href: "#research",
    message:
      "Here's a look at my technical research interests and contributions.",
    pose: "point",
    showInMenu: false,
  },
  {
    id: "journey",
    label: "Journey",
    href: "#journey",
    message:
      "Follow my timeline from starting EEE to IoT prototyping, hackathons, and MERN development.",
    pose: "point",
    showInMenu: true,
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
    message:
      "Have an idea or an opportunity in mind? I'd love to connect!",
    pose: "welcome",
    showInMenu: true,
  },
];

export const sectionMessageMap = guideSections.reduce((acc, section) => {
  acc[section.id] = section;
  return acc;
}, {});

export const navGuideSections = guideSections.filter((s) => s.showInMenu);
