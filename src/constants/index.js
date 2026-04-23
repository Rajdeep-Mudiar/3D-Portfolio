import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  mindsync,
  weather_crop,
  sahayakissan,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "AI & ML Developer",
    icon: web,
  },
  {
    title: "Full Stack Developer",
    icon: mobile,
  },
  {
    title: "AI Agent Specialist",
    icon: backend,
  },
  {
    title: "Computer Vision Expert",
    icon: creator,
  },
];

const technologies = [
  {
    name: "Python",
    icon: javascript, // Placeholder, should ideally use Python icon if available
  },
  {
    name: "FastAPI",
    icon: nodejs, // Placeholder
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "TensorFlow",
    icon: threejs, // Placeholder
  },
  {
    name: "OpenCV",
    icon: git, // Placeholder
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "AWS",
    icon: tailwind, // Placeholder
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "SQL",
    icon: redux, // Placeholder
  },
  {
    name: "C++",
    icon: typescript, // Placeholder
  },
];

const experiences = [
  {
    title: "Intern",
    company_name: "FRINT Technologies LLP",
    icon: meta, // Placeholder
    iconBg: "#E6DEDD",
    date: "Current",
    points: [
      "Working as an intern at FRINT Technologies LLP.",
      "Focused on AI, ML, and full-stack development solutions.",
    ],
  },
  {
    title: "Semi Finalist",
    company_name: "ET GenAI Hack'26",
    icon: starbucks, // Placeholder
    iconBg: "#383E56",
    date: "2026",
    points: [
      "Reached the semi-finals of the ET GenAI Hackathon 2026.",
      "Developed innovative AI solutions under competitive pressure.",
    ],
  },
  {
    title: "Hackathon Participant",
    company_name: "Gauherk Hackathon",
    icon: tesla, // Placeholder
    iconBg: "#E6DEDD",
    date: "February 2026",
    points: [
      "Participated in the Gauherk Hackathon at Gauhati University.",
      "Collaborated on AI-powered agriculture solutions for crop monitoring.",
    ],
  },
  {
    title: "Team Leader",
    company_name: "HACKDAYS 3.0",
    icon: shopify, // Placeholder
    iconBg: "#383E56",
    date: "March 2025",
    points: [
      "Led Team CodeBusters in building an AI-powered platform for education and mental health.",
      "Developed chatbots, a therapy platform, and real-time alert systems.",
      "Used Node.js, Express, MongoDB, and APIs like OpenWeather and GDACS.",
    ],
  },
];

const testimonials = [];

const projects = [
  {
    name: "MindSync AI",
    description:
      "Real-time voice assistant that detects user emotions and adapts responses dynamically. Built with a Bi-Directional LSTM model (92% accuracy) and integrated with Vapi for conversational flow.",
    tags: [
      {
        name: "FastAPI",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js",
        color: "green-text-gradient",
      },
      {
        name: "React",
        color: "pink-text-gradient",
      },
      {
        name: "LSTM",
        color: "orange-text-gradient",
      },
    ],
    image: mindsync,
    source_code_link: "https://github.com/ARYANCY/nlp-voice-emotion-analyzer.git",
    source_deployed_link: "https://nlp-voice-emotion-analyzer-1.onrender.com/",
  },
  {
    name: "SahayaKISSAN",
    description:
      "Integrated AI-powered agriculture platform featuring a multilingual voice chatbot, smart crop selection, disease prevention, and IoT-based smart farming solutions.",
    tags: [
      {
        name: "AI Advisory",
        color: "blue-text-gradient",
      },
      {
        name: "Computer Vision",
        color: "green-text-gradient",
      },
      {
        name: "IoT",
        color: "pink-text-gradient",
      },
    ],
    image: sahayakissan,
    source_code_link: "https://github.com/Rajdeep-Mudiar/SahayaKISSAN",
    source_deployed_link: "", // No deployed link provided for this one in the input message, keeping it empty
  },
  {
    name: "Weather & Crop System",
    description:
      "Deep learning–based system to predict weather conditions and recommend suitable crops based on historical agricultural datasets to support farmers with data-driven decisions.",
    tags: [
      {
        name: "Python",
        color: "blue-text-gradient",
      },
      {
        name: "Deep Learning",
        color: "green-text-gradient",
      },
      {
        name: "ML",
        color: "pink-text-gradient",
      },
    ],
    image: weather_crop,
    source_code_link: "https://github.com/Rajdeep-Mudiar/Crop_Recommendation_Weather_Prediction.git",
    source_deployed_link: "https://crop-weather-frontend.onrender.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };
