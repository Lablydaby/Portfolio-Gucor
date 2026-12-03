// Project data shared by the v2 gallery and the v3 work index.
// Project thumbnails
import simplyfiImage from '../imgs/simplyfi.webp';
import aiImage from '../imgs/ai.webp';
import pathfinderImage from '../imgs/pathviz.webp';
import blogImage from '../imgs/blog.webp';
import datastructarImage from '../imgs/datastructar-thumb.webp';
import babyImage from '../imgs/baby.webp';
import baby1 from '../imgs/baby1.webp';
import honeyImage from '../imgs/honey.webp';
import uppaImage from '../imgs/uppa.webp';
import gameImage from '../imgs/game.webp';
import smImage from '../imgs/sm.webp';
import lechownImage from '../imgs/lechown.webp';
import logoImage from '../imgs/logo.webp';
import rehaulImage from '../imgs/rehaul.webp';
import emailCoverImage from '../imgs/EmailCover.webp';
import email1 from '../imgs/Email1.webp';
import email2 from '../imgs/Email2.webp';
import email3 from '../imgs/Email3.webp';
import email4 from '../imgs/Email4.webp';

// Project gallery images
import blog1 from '../imgs/blog1.webp';
import blog2 from '../imgs/blog2.webp';
import blog3 from '../imgs/blog3.webp';
import ai1 from '../imgs/ai1.webp';
import ai2 from '../imgs/ai2.webp';
import ai3 from '../imgs/ai3.webp';
import simplyfi1 from '../imgs/simplyfi1.webp';
import simplyfi2 from '../imgs/simplyfi2.webp';
import simplyfi3 from '../imgs/simplyfi3.webp';
import honey1 from '../imgs/honey1.webp';
import honey2 from '../imgs/honey2.webp';
import ar1 from '../imgs/ar1.webp';
import ar2 from '../imgs/ar2.webp';
import ar3 from '../imgs/ar3.webp';
import ar4 from '../imgs/ar4.webp';
import ar5 from '../imgs/ar5.webp';
import uppa1 from '../imgs/uppa1.webp';
import uppa2 from '../imgs/uppa2.webp';
import uppa3 from '../imgs/uppa3.webp';
import uppa4 from '../imgs/uppa4.webp';
import game1 from '../imgs/game1.webp';
import game2 from '../imgs/game2.webp';
import game3 from '../imgs/game3.webp';
import game4 from '../imgs/game4.webp';
import sm2 from '../imgs/sm2.webp';
import sm3 from '../imgs/sm3.webp';
import sm4 from '../imgs/sm4.webp';
import sm5 from '../imgs/sm5.webp';
import sm6 from '../imgs/sm6.webp';
import sm7 from '../imgs/sm7.webp';
import sm8 from '../imgs/sm8.webp';
import sm9 from '../imgs/sm9.webp';
import sm10 from '../imgs/sm10.webp';
import sm11 from '../imgs/sm11.webp';
import lechown1 from '../imgs/lechown1.webp';
import lechown2 from '../imgs/lechown2.webp';
import logo1 from '../imgs/logo1.webp';
import logo2 from '../imgs/logo2.webp';
import logo3 from '../imgs/logo3.webp';
import pathviz from '../imgs/pathviz.webp';
import rehaul1 from '../imgs/rehaul1.webp';
import rehaul2 from '../imgs/rehaul2.webp';
import rehaul3 from '../imgs/rehaul3.webp';
import rehaul4 from '../imgs/rehaul4.webp';
import rehaul5 from '../imgs/rehaul5.webp';
import rehaul6 from '../imgs/rehaul6.webp';


export interface Project {
  title: string;
  description: string;
  image: string;
  gallery: string[];
  link: string;
  technologies: string[];
  category: string;
  subcategory?: string; // e.g. "Email Design" under "Graphic Design"
  featured: boolean;
  role: string;
}

export const projects: Project[] = [
  {
    title: 'AI Think So!',
    description: 'AI Think So! lets you generate smart, topic-based quizzes in seconds using AI. Whether testing knowledge, hosting a trivia night, or just having fun, this tool makes it effortless to create, share, and play quizzes with anyone, anywhere.',
    image: aiImage,
    gallery: [ai1, ai2, ai3],
    link: 'https://one26finalproj-nhp7.onrender.com/?fbclid=IwY2xjawL5VSNleHRuA2FlbQIxMABicmlkETFFZnJmWjlYUWRnektuNUQ2AR7S5i6qbytrAn6z2mUyq5oWVdNN_uPNKqd8Grn2CFvQ99p4V5eupYufudACew_aem_paV2kYuu8D_EOsbYItVGiA er.com',
    technologies: ['Django', 'React', 'Tailwind CSS'],
    category: 'Website',
    featured: true,
    role: 'UI/UX Designer, Frontend Developer'
  },
  {
    title: 'DatastructAR',
    description: 'DataStructAR is a marker-based augmented reality learning app that uses interactive 3D models to visualize and manipulate data structures like arrays, linked lists, stacks, and queues. Designed for Android, it supports hands-on, visual learning to make complex computer science concepts easier to understand.',
    image: datastructarImage,
    gallery: [ar1, ar2, ar3, ar4, ar5],
    link: 'https://www.youtube.com/watch?v=GwXIXIdi_8E',
    technologies: ['Unity', 'Vuforia', 'C#', 'Blender'],
    category: 'Mobile App',
    featured: false,
    role: 'Full Stack Developer'
  },
  {
    title: 'Cybersecurity',
    description: 'This website is an educational cybersecurity platform designed to teach users how to identify and protect against phishing attacks. Through interactive simulations and real-world examples, users learn to spot malicious emails, fake websites, and other social engineering tactics.',
    image: blogImage,
    gallery: [blog1, blog2, blog3],
    link: 'https://one34-cybersecurity-blog.onrender.com/',
    technologies: ['React', 'JavaScript', 'Tailwind CSS'],
    category: 'Website',
    featured: false,
    role: 'UI/UX Designer, Frontend Developer'
  },
  {
    title: 'PathViz',
    description: 'A web-based tool that visually demonstrates how Dijkstra Algorithm and A Search find the shortest path between two points on a customizable grid.',
    image: pathfinderImage,
    gallery: [pathviz],
    link: 'https://github.com/Lablydaby/Gucor_LAB3#',
    technologies: ['CSS', 'HTML', 'JavaScript'],
    category: 'Website',
    featured: false,
    role: 'UI/UX Designer, Frontend Developer'
  },
  {
    title: 'SimplyFi',
    description: 'SimplyFi is a budgeting dashboard that helps users manage income and expenses with AI-generated financial insights. It features responsive design and real-time data visualization.',
    image: simplyfiImage,
    gallery: [simplyfi1, simplyfi2, simplyfi3],
    link: 'https://github.com/Fake1prog/CMSC-126_Long-Exam-2_Personal-Budget-Tracker?fbclid=IwY2xjawL5XFJleHRuA2FlbQIxMABicmlkETFFZnJmWjlYUWRnektuNUQ2AR5qfpPWIrLSwtkLb7ChspfHHYs7oMMChSOahEEZE8laU1XqaUOdQ8UC0R6e_Q_aem_nDPgvlda1ZWnEAKK8YAqVg',
    technologies: ['Django', 'JavaScript', 'Tailwind CSS'],
    category: 'Website',
    featured: false,
    role: 'UI/UX Designer, Frontend Developer'
  },
  {
    title: 'Honey OS',
    description: 'Honey OS is a desktop interface concept featuring voice command integration and basic file management utilities like a notepad, with the goal of simplifying everyday computing tasks.',
    image: honeyImage,
    gallery: [honey1,honey2],
    link: '#',
    technologies: ['Java', 'NetBeans'],
    category: 'Web App',
    featured: true,
    role: 'UI/UX Designer, Frontend Developer'
  },
  {
    title: 'Baby IDE',
    description: 'A custom integrated development environment tailored for the Baby programming language, complete with run, compile, file I/O features, and syntax highlighting.',
    image: babyImage,
    gallery: [baby1],
    link: '#',
    technologies: ['Java', 'NetBeans'],
    category: 'Web App',
    featured: true,
    role: 'UI/UX Designer, Frontend Developer'
  },

  {
    title: '1081',
    description: 'A top-down educational stealth game set in Cebu, Philippines during Former President Ferdinand Marcos Sr. regime.',
    image: gameImage,
    gallery: [game1,game2,game3,game4],
    link: 'https://liaminaki.itch.io/1081?fbclid=IwY2xjawL5ZDhleHRuA2FlbQIxMABicmlkETFFZnJmWjlYUWRnektuNUQ2AR6sKPpTwmp_3qV0lcG7OqBozjotC7uI-eFLxFY0q2nuUInHjdfl7TYN6QVIXA_aem__ySgjnmbprLdKZnUBaosRg',
    technologies: ['Unity'],
    category: 'Web App',
    featured: true,
    role: 'UI/UX Designer, Frontend Developer'
  },

  {
    title: 'Uppa',
    description: 'Uppa is a location-based mobile app that connects renters with nearby accommodations—boarding houses, apartments, and condos—making it easy to find and manage rentals. Landlords benefit from organized property management and marketing tools.',
    image: uppaImage,
    gallery: [uppa1, uppa2, uppa3, uppa4],
    link: 'https://www.figma.com/design/pyQu6tbID1cLzZuaLdq9Cy/UPPA?node-id=0-1&p=f&t=7HOfgVNloKhwxqe0-0',
    technologies: ['Figma'],
    category: 'Mobile App',
    featured: true,
    role: 'UI/UX Designer'
  },
  // Graphic Design Projects
  {
    title: 'Social Media Campaign',
    description: 'A comprehensive social media campaign featuring engaging posts, stories, and carousel designs for brand awareness and audience engagement. Includes platform-specific optimizations for Instagram, Facebook, and Twitter.',
    image: smImage,
    gallery: [sm2,sm3,sm4,sm5,sm6,sm7,sm8,sm9,sm10,sm11],
    link: '#',
    technologies: ['Adobe Photoshop', 'Canva', 'Illustrator'],
    category: 'Graphic Design',
    featured: false,
    role: 'Graphic Designer'
  },
  {
    title: 'Gaming Visual Assets',
    description: 'A collection of gaming-related graphic designs including character concepts, UI elements and game interface mockups. Features vibrant colors and dynamic compositions.',
    image: lechownImage,
    gallery:[lechown1,lechown2],
    link: 'https://github.com/liaminaki/lechown',
    technologies: ['Adobe Photoshop', 'Illustrator', 'Procreate'],
    category: 'Graphic Design',
    featured: false,
    role: 'Game Artist'
  },
  {
    title: 'ECommerce',
    description: 'A collection of eCommerce interfaces showcasing improved layouts, refined UI elements, and modern visual compositions. Emphasizes clean aesthetics, intuitive navigation, and engaging user experiences through thoughtful design choices.',
    image: rehaulImage,
    gallery:[rehaul1,rehaul2,rehaul3,rehaul4,rehaul5,rehaul6],
    link: 'https://www.figma.com/design/K5aNXcvJPGioPhVx46r6Ul/KA-CHAVA?node-id=0-1&p=f&t=SyLugCxEeqg3dLov-0',
    technologies: ['Figma', 'Adobe Photoshop'],
    category: 'Website',
    featured: false,
    role: 'UI/UX Developer'
  },
  
  {
    title: 'Logo Design Portfolio',
    description: 'A diverse collection of logo designs for various industries. Each logo is crafted with attention to scalability, memorability, and brand identity.',
    image: logoImage,
    gallery: [logo1,logo2,logo3],
    link: '#',
    technologies: ['Adobe Illustrator', 'Photoshop', 'Figma'],
    category: 'Graphic Design',
    featured: false,
    role: 'Logo Designer'
  },
  {
    title: 'Email Design',
    description: 'Marketing and transactional email templates designed for clarity, engagement, and brand consistency.',
    image: emailCoverImage,
    gallery: [emailCoverImage, email1, email2, email3, email4],
    link: 'https://www.figma.com/design/jI1jtf4nMBQNwd6Qj4I07I/Emails?node-id=0-1&t=dhYBIV14zXVcmJ7x-1',
    technologies: ['HTML', 'CSS', 'Figma'],
    category: 'Email Design',
    featured: false,
    role: 'Email Designer'
  },
];
