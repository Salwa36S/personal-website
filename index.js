

const projects = [
  {
    title: "PadelFlow",icon:"images/kinetic_padel_logo.png",
    description:
      "A responsive padel court booking platform that allows customers to reserve courts while administrators manage bookings, availability, pricing, and offers.",

    technologies: [
      "Laravel",
      "PHP",
      "React",
      "JavaScript",
      "MySQL"
    ],

    highlight:
      "Court availability management, dynamic booking, admin dashboard, and Thawani sandbox payment integration.",

    codeLink:
      "https://github.com/Salwa36S/PadelFlow",

    liveDemo: "",

    color: "blue"
  },

  {
    title: "SaveWell",icon:'',
    description:
      "A full-stack application organized into separate client-side and server-side components.",

    technologies: [
      "JavaScript",
      "HTML",
      "CSS"
    ],

    highlight:
      "Separate frontend and backend project structure.",

    codeLink:
      "https://github.com/Salwa36S/savewell_app",

    liveDemo: "",

    color: "purple"
  },
  {
    title: "weather app",icon:'',
    description:
      "website show the weather conditions for user in current day and the rest of week.",

    technologies: [
      
      "HTML",
      "CSS"
    ],

    highlight:
      "html and css .",

    codeLink:
      "https://github.com/Salwa36S/weather-app",

    liveDemo: "",

    color: "blue"
  }
];
const template = document.querySelector("#project-card");
const grid = document.querySelector(".grid");

projects.forEach((p) => {
  const card = template.content.cloneNode(true);

  card.querySelector("h3").textContent = p.title;

  card.querySelector(".banner").classList.add(p.color);

  const icon = card.querySelector(".icon");

  if (p.icon) {
    const img = document.createElement("img");
    img.src = p.icon;
    img.alt = p.title + " logo";
    icon.append(img);
  } else {
    icon.textContent = "💻";
  }

  card.querySelector(".description").textContent = p.description;

  const tags = card.querySelector(".tags");

  p.technologies.forEach((t) => {
    const tag = document.createElement("span");
    tag.textContent = t;
    tag.classList.add("tag");
    tags.append(tag);
  });

  card.querySelector(".highlight").textContent = p.highlight;

  card.querySelector(".code").href = p.codeLink;

  const demo = card.querySelector(".demo");

  if (p.liveDemo) {
    demo.href = p.liveDemo;
  } else {
    demo.textContent='';
  }

  grid.append(card);
});