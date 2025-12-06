export const navItems = [
  { type: "link", contentText: "home", href: "#" },
  { type: "link", contentText: "about us", href: "#" },
  { type: "link", contentText: "courses", href: "#" },
  { type: "link", contentText: "special offers", href: "#" },
  {
    type: "button",
    contentText: "resources",
    className: "btn-resources",
    imgSrc: "../../../public/icons/arrow.png",
    imgAlt: "arrow",
    resourcesItemsClassNames: "resourcesItems",
    resourcesItems: [
      { type: "link", contentText: "blog", href: "#" },
      { type: "link", contentText: "news", href: "#" },
      { type: "link", contentText: "classroom gallary", href: "#" },
      { type: "link", contentText: "feedbacks", href: "#" },
      { type: "link", contentText: "tech glossary", href: "#" },
    ],
  },
  { type: "link", contentText: "contanct", href: "#" },
];

export const heroDescription = [
  {
    id: 1,
    text: "Here technology education is combined with real practical knowledge and skills. Since the day we started, our main goal has been to train the next generation of IT professionals through high-quality, practical and career-oriented training programs.",
  },
  {
    id: 2,
    text: "At JET Academy we believe technology is the language of the future — and everyone should have the opportunity to learn it. Our mission is to make IT education accessible, effective and inspiring for people of all ages and educational backgrounds.",
  },
];

export const coursesCardData = [
  {
    id: 1,
    title: "Front-End Programming Course",
    description: "Build interactive and modern websites!",
    lessonsPerWeek: 2,
    duration: "5 month",
    imgSrc: "../../public/images/front-end-programming.png",
    imgAlt: "Front-End Programming",
    tags: ["react.js", "next.js", "html", "css", "js", "typescript"],
  },
  {
    id: 2,
    title: "Full Stack Development course",
    description: "Build complete web applications from scratch!",
    lessonsPerWeek: 2,
    duration: "7 month",
    imgSrc: "../../public/images/full-stack-development.png",
    imgAlt: "Full Stack Development",
    tags: ["node.js", "express.js", "mongodb", "react.js", "html", "js"],
  },
  {
    id: 3,
    title: "Python Back-End Development course",
    description: "Build intelligent servers, APIs, and scalable apps!",
    lessonsPerWeek: 2,
    duration: "6 month",
    imgSrc: "../../public/images/python-back-end-development.png",
    imgAlt: "Python Back-End Development",
    tags: ["api", "ai", "redis", "python", "django"],
  },
  {
    id: 4,
    title: "Java Back-End Development course",
    description: "Create robust servers, APIs, and scalable systems!",
    lessonsPerWeek: 2,
    duration: "6 month",
    imgSrc: "../../public/images/java-back-end-development.png",
    imgAlt: "Java Back-End Development",
    tags: ["microservices", "java", "spring boot", "api"],
  },
  {
    id: 5,
    title: "IT Help Desk course",
    description: "Learn IT, solve real problems, and shape your career!",
    lessonsPerWeek: 2,
    duration: "4 month",
    imgSrc: "../../public/images/it-help-desk.png",
    imgAlt: "IT Help Desk",
    tags: ["technical support", "help desk", "operating systems"],
  },
  {
    id: 6,
    title: "Cybersecurity course",
    description: "From attacks to defense – become a cybersecurity expert!",
    lessonsPerWeek: 2,
    duration: "6 month",
    imgSrc: "../../public/images/cybersecurity.png",
    imgAlt: "Cybersecurity",
    tags: ["security", "cybersecurity", "ethical hacking"],
  },
  {
    id: 7,
    title: "Microsoft Office Programs course",
    description: "Learn Office Programs at a professional level!",
    lessonsPerWeek: 2,
    duration: "2 month",
    imgSrc: "../../public/images/microsoft-office-programs.png",
    imgAlt: "Microsoft Office Programs",
    tags: ["powerpoint", "microsoft outlook", "microsoft word", "excel"],
  },
  {
    id: 8,
    title: "Practical Computer Skills course",
    description: "Practical computer education accessible for everyone!",
    lessonsPerWeek: 2,
    duration: "2 month",
    imgSrc: "../../public/images/practical-computer-skills.png",
    imgAlt: "Practical Computer Skills",
    tags: ["google docs", "artificial intelligence", "hardware"],
  },
  {
    id: 9,
    title: "English language course",
    description: "Speak English fluently!",
    lessonsPerWeek: 2,
    duration: "6 month",
    imgSrc: "../../public/images/English-language.png",
    imgAlt: "English Language",
    tags: ["writing", "conversation day", "english", "general english"],
  },
];

export const academyAdvantages = [
  {
    id: 1,
    title: "Modern and Continuously Updated Curriculum",
    description:
      "Our programs are regularly updated to match the demands of the job market and cover the latest technologies.",
  },
  {
    id: 2,
    title: "Real Projects and Daily Assignments",
    description:
      "Each of our courses is enriched with practical tasks and projects that reflect real-world work environments.",
  },
  {
    id: 3,
    title: "Highly Experienced and Professional Instructors",
    description:
      "Industry professionals share their knowledge and support students in building successful careers.",
  },
  {
    id: 4,
    title: "Comfortable Learning Environment and Modern Equipment",
    description:
      "We provide a productive learning atmosphere equipped with modern technology to make the training process more effective.",
  },
  {
    id: 5,
    title: "High-Quality Training at Affordable Prices",
    description:
      "Our pricing policy makes quality education accessible for everyone.",
  },
  {
    id: 6,
    title: "Conveniently Located Office",
    description:
      "Our office located in the city center provides convenience for students in terms of transport.",
  },
];

export const teamData = [
  {
    id: 1,
    name: "Gündüz Heydarov",
    role: "Python Back-End Development Teacher",
    imgSrc: "../../public/images/gunduz-heydarov.jpeg",
    imgAlt: "Gündüz Heydarov"
  },
  {
    id: 2,
    name: "Mammadali Mammadaliyev",
    role: "Python Back-End Development Teacher",
    imgSrc: "../../public/images/mammadali-mammadaliyev.jpeg",
    imgAlt: "Mammadali Mammadaliyev"
  },
  {
    id: 3,
    name: "Vahid Teymurlu",
    role: "Data Analytics Teacher",
    imgSrc: "../../public/images/vahid-teymurlu.jpeg",
    imgAlt: "Vahid Teymurlu"
  },
  {
    id: 4,
    name: "Gülnara Daşdemirova",
    role: "Microsoft Office Programs Teacher",
    imgSrc: "../../public/images/gulnara-dashdemirova.jpeg",
    imgAlt: "Gülnara Daşdemirova"
  },
  {
    id: 5,
    name: "Murad Orucov",
    role: "Full Stack Development Teacher",
    imgSrc: "../../public/images/murad-orucov.jpeg",
    imgAlt: "Murad Orucov"
  },
  {
    id: 6,
    name: "Ramin Mammedzade",
    role: "Full Stack Development Teacher",
    imgSrc: "../../public/images/ramin-mammedzade.jpeg",
    imgAlt: "Ramin Mammedzade"
  },
  {
    id: 7,
    name: "Şamil Vasiyev",
    role: "Full Stack Development Teacher",
    imgSrc: "../../public/images/shamil-vasiyev.jpeg",
    imgAlt: "Şamil Vasiyev"
  },
  {
    id: 8,
    name: "Müşviq Manafli",
    role: "Java Back-End Development Teacher",
    imgSrc: "../../public/images/mushviq-manafli.jpeg",
    imgAlt: "Müşviq Manafli"
  },
  {
    id: 9,
    name: "Hüseynağa Qurbanov",
    role: "Practical Computer Knowledge Teacher",
    imgSrc: "../../public/images/huseynaga-qurbanov.jpeg",
    imgAlt: "Hüseynağa Qurbanov"
  },
  {
    id: 10,
    name: "Ceyhun Şerafxanov",
    role: "IT Help Desk Teacher",
    imgSrc: "../../public/images/ceyhun-sherafxanov.jpeg",
    imgAlt: "Ceyhun Şerafxanov"
  },
  {
    id: 11,
    name: "Arif Muxtarov",
    role: "IT Help Desk Teacher",
    imgSrc: "../../public/images/arif-muxtarov.jpeg",
    imgAlt: "Arif Muxtarov"
  },
  {
    id: 12,
    name: "Tural Kerimov",
    role: "IT Help Desk Teacher",
    imgSrc: "../../public/images/tural-kerimov.jpeg",
    imgAlt: "Tural Kerimov"
  },
  {
    id: 13,
    name: "Nazlı İbrahimli",
    role: "English Teacher",
    imgSrc: "../../public/images/nazli-ibrahimli.jpeg",
    imgAlt: "Nazlı İbrahimli"
  },
  {
    id: 14,
    name: "Nicat Babayev",
    role: "Cybersecurity Teacher",
    imgSrc: "../../public/images/nicat-babayev.jpeg",
    imgAlt: "Nicat Babayev"
  },
  {
    id: 15,
    name: "Hüseyn Rüstəmli",
    role: "Java Back-End Programming Mentor",
    imgSrc: "../../public/images/huseyn-rustemli.jpeg",
    imgAlt: "Hüseyn Rüstəmli"
  },
  {
    id: 16,
    name: "Yusif Teymurlu",
    role: "Python Back-End Development Mentor",
    imgSrc: "../../public/images/yusif-teymurlu.jpeg",
    imgAlt: "Yusif Teymurlu"
  }
];
