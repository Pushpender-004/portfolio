import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.jpeg';
import projectImg1 from '../assets/project1.png';
import projectImg2 from '../assets/project2.png';
import projectImg3 from '../assets/project3.png';
import projectImg4 from '../assets/project4.png';
import projectImg5 from '../assets/project5.png';
import projectImg6 from '../assets/project6.png';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['Html5', 'Css3', 'JavaScript(ES6+)', 'Reactjs', 'Responsive Web Design', 'Tailwind CSS', 'Bootstrap']
  },
  {
    title: 'UI Development',
    icon: FaServer,
    description: 'Crafting clean, accessible, and visually appealing user interfaces with modern CSS techniques.',
    tags: ['Flexbox', 'CSS Grid', 'DOM Manipulation', 'CSS Animation', 'Responsive Design']
  },
  {
    title: 'Responsive Web Design',
    icon: FaDatabase,
    description: 'Creating mobile-first, cross-browser compatible websites that deliver a seamless experience across all devices.',
    tags: ['Mobile First Design','Media Queries','Cross Browser Compatibility','Performance Optimization']
  },
  
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'VS Code', 'Chrome Developer Tools ', 'Figma']
  },

   {
    title: 'Currently Learning',
    icon: FaCloud,
    description: 'Continuously expanding my skill set by learning modern frontend technologies and best practices.',
    tags: ['Typescript', 'Nextjs', 'Framer Motion']
  },
];



export const projects = [
  {
    title: "Portfolio Website",
    description: "Built a responsive personal portfolio website using React.js, Tailwind CSS, and Framer Motion, project showcases, skills, and a clean, user-friendly interface.",
    image: projectImg1,
    tech: ["Reactjs", "Tailwind CSS", "Framer Motion", "Vite"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "https://github.com/Pushpender-004/portfolio.git",
  },
  {
    title: "Weather App",
    description: " Developed a responsive weather application using React.js and Open Weather API, displaying real-time temperature,humidity, wind speed, and weather conditions.",
    image: projectImg2,
    tech: ["Reactjs", "Fetch API"],
    icons: [FaReact, FaNodeJs, FaDatabase ],
    demo: "https://mosam-eight.vercel.app/",
    code: "https://github.com/Pushpender-004/Mosam.git",
  },
  {
    title: "Recipe App",
    description: " A responsive recipe application where users can search for recipes. Built using HTML, CSS, JavaScript. It has a clean Ul and provides a smooth user experience.",
    image: projectImg3,
    tech: ["Html5", 'Css3', 'Javascript(ES5+)', 'Fetch API'],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://recipe-app-tvdq.vercel.app/",
    code: "https://github.com/Pushpender-004/Recipe-app.git",
  },
  {
    title: "Spotify clone",
    description: " Developed a responsive Spotify Clone using HTML, CSS, and JavaScript. Recreated Spotify's user interface with playlists, a music player layout, navigation, and a clean, user-friendly design.",
    image: projectImg4,
    tech: ["Html5", 'Css3', 'Javascript(ES5+)'],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://spotify-clone-swart-gamma-55.vercel.app/",
    code: "https://github.com/Pushpender-004/spotify-clone.git",
  },
   {
    title: "Netflix clone",
    description: " Developed a responsive Netflix Clone using HTML5 and CSS3, recreating the Netflix homepage with a modern layout, movie sections, and a clean, visually appealing user interface.",
    image: projectImg5,
    tech: ["Html5", 'Css3'],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://netflix-alpha-six-31.vercel.app/",
    code: "https://github.com/Pushpender-004/Netflix.git",
  },
   {
    title: "TO-DO-LIST",
    description: " Developed a responsive To-Do List application using HTML5, CSS3, and JavaScript, allowing users to add, delete, and manage daily tasks through a clean and user-friendly interface.",
    image: projectImg6,
    tech: ["Html5", 'Css3', 'javascript'],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://to-do-list-beryl-one-90.vercel.app/",
    code: "https://github.com/Pushpender-004/TO-DO-LIST.git",
  }
];


