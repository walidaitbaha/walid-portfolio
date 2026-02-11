export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" }, // Bedelna Testimonials b Experience hit nta etudiant
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I focus on building scalable Full-stack solutions with Laravel & React",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm flexible with remote collaboration & agile workflows",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My Tech Stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for Backend Architecture.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently mastering Advanced Laravel & Microservices",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Smart Inventory Management System",
    des: "A full-stack solution for tracking stock, managing suppliers, and generating PDF invoices using Laravel & React.",
    img: "/p1.svg", // Men be3d ghadi t-bedel had tswira b screenshot dyal khedmtk
    iconLists: ["/re.svg", "/tail.svg", "/lar.svg", "/mysql.svg"],
    link: "https://github.com/walidaitbaha/Gestion-Project",
  },
  {
    id: 2,
    title: "Custom E-Commerce API",
    des: "A robust Backend API with JWT authentication, payment gateway integration, and role-based access control.",
    img: "/p2.svg",
    iconLists: ["/lar.svg", "/mysql.svg", "/postman.svg", "/docker.svg"],
    link: "https://github.com/walidaitbaha/School-System",
  },
];

// Hiyedna l-testimonials hit kibanou "Fake" ila maktich khadem m3a nass kbar
export const testimonials = []; 

export const companies = []; // T9der t-khalliha khawya hta t-khdem m3a agences

export const workExperience = [
  {
    id: 1,
    title: "Software Engineering Student",
    desc: "Currently in my 1st year of Engineering cycle, focusing on full-stack web architectures.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Freelance Full-stack Developer",
    desc: "Building custom web applications for small businesses using React and Laravel.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
];

export const socialMedia = [
  { id: 1, img: "/git.svg", link: "https://github.com/walidaitbaha" },
  { id: 3, img: "/link.svg", link: "https://www.linkedin.com/in/walid-ait-baha-501bb6353/" },
];