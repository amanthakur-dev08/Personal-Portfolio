// Edit this file anytime to update your portfolio content and links.
const portfolio = {
  name: "Aman Kumar",
  role: "Web Developer & AI/ML Student",
  status: "Available for collaborations",
  headlineTop: "Building sharp web",
  headlinePrefix: "products & ",
  headlineAccent: "AI tools.",
  intro:
    "First-year B.Tech CS (AI) student at GLA University crafting modern React interfaces, solving DSA in Java, and exploring machine learning.",
  about:
    "I’m Aman Kumar, a web developer interested in modern interfaces, AI and machine learning. I practice problem solving and DSA in Java. I’m also currently working on my own startup project, exploring ideas and turning them into a working product.",
  education: {
    institution: "GLA University",
    degree: "B.Tech in Computer Science in AI",
    year: "First-year undergraduate",
    summary: "B.Tech in Computer Science in AI · GLA University · First year"
  },
  leetcode: {
    problemsSolved: 70,
    goal: 150,
    url: "https://leetcode.com/u/Aman_Thakur_028/"
  },
  githubProfile: "https://github.com/amanthakur-dev08",
  story: [
    {
      index: "01",
      title: "Web development",
      description:
        "I use HTML, CSS, JavaScript and React to build responsive front-end interfaces and support CRUD interactions."
    },
    {
      index: "02",
      title: "Design",
      description:
        "I use Figma to explore clean layouts, visual hierarchy, and thoughtful interface ideas before writing code."
    },
    {
      index: "03",
      title: "Problem solving",
      description:
        "I practice data structures and algorithms in Java and use Python for AI and machine learning."
    }
  ],
  projects: [
    {
      id: "picture-gallery",
      title: "Picture Gallery (CRUD App)",
      badge: "My 3rd Project",
      theme: "gallery",
      featured: true,
      description:
        "Built as my 3rd web development project during a 2-hour timed exam, this is a responsive Picture Gallery web app powered by React and JavaScript with full CRUD functionality.",
      details:
        "Developed in 2 hours under exam conditions as my 3rd web development project, Picture Gallery is a responsive single-page React + Vite application demonstrating core state management and full CRUD operations using JavaScript.",
      features: [
        [
          "Create & Update Modals",
          "Reusable modal dialog for adding new pictures and editing existing ones, pre-filled with the current title and URL."
        ],
        [
          "Read & Delete",
          "Clean, responsive card grid with 3 columns on desktop and 2 on mobile, displaying 12 seeded photo items with quick Edit and Delete actions."
        ],
        [
          "Accessible Form Validation",
          "Custom client-side validation using accessible modal dialogs and aria-invalid form states."
        ],
        [
          "Minimalist Responsive UI",
          "Square image frames, balanced spacing, and clear action hierarchy across screen sizes."
        ]
      ],
      tools: ["React", "JavaScript", "Vite", "CSS3", "CRUD", "Vercel"],
      live: "https://amanreactapp-lilac.vercel.app/",
      github: "https://github.com/amanthakur-dev08/Aman_App"
    },
    {
      id: "knight-studios",
      title: "Knight Studios Website Clone",
      badge: "My 4th Project",
      theme: "agency",
      featured: true,
      description:
        "Built as my 4th web development project during a 2-hour timed exam, this is a multi-section agency landing page recreating the 2023 Knight Studios design using React and Vite.",
      details:
        "Created in 2 hours under exam conditions as my 4th web development project, this front-end clone recreates the clean agency layout of the 2023 Knight Studios template. Built as a React + Vite single-page application, it brings together a bold hero banner, navigation bar, About Us overview, Services list, Team member cards, Contact details with a minimalist form UI, and a dark textured footer featuring a newsletter signup bar and social links.",
      features: [
        [
          "Multi-Section Agency Layout",
          "Hero banner, sticky navigation, About Us, Services, Team member cards, and structured contact area."
        ],
        [
          "React + Vite Architecture",
          "Modular component sections bundled fast with Vite and deployed smoothly on Vercel."
        ]
      ],
      tools: ["React", "Vite", "HTML5", "CSS3", "Vercel"],
      live: "https://amanapptheory.vercel.app/",
      github: "https://github.com/amanthakur-dev08/Aman_App_Theory"
    },
    {
      id: "netflix-clone",
      title: "Netflix India Clone",
      badge: "My 1st Project",
      theme: "cinema",
      featured: false,
      description:
        "My first web dev project — a responsive Netflix India UI clone built from scratch using HTML & CSS with a hero section, Trending Now carousel and FAQ layout.",
      details:
        "My very first web development project — a responsive Netflix India landing page clone built with pure HTML5 and CSS3. Features a hero banner, glowing curved divider, scrollable Trending Now carousel with ranked posters, feature cards, FAQ section, footer, and custom SVG favicon.",
      features: [
        [
          "Hero & Curved Divider",
          "Full-bleed dark hero banner paired with a glowing curved section divider and email CTA."
        ],
        [
          "Trending Carousel & FAQ",
          "Scrollable ranked poster row, feature cards, responsive accordion FAQ layout, and custom favicon."
        ]
      ],
      tools: ["HTML5", "CSS3", "Vercel"],
      live: "https://netflix-clone-by-aman-kumar.vercel.app/",
      github: "https://github.com/amanthakur-dev08/Netflix---clone"
    },
    {
      id: "meta-clone",
      title: "Meta Home-Page Clone",
      badge: "My 2nd Project",
      theme: "meta",
      featured: false,
      description:
        "My second web dev project — a responsive clone of Meta’s homepage built with pure HTML5 & CSS3, featuring a sticky video hero, product grid, and mobile-friendly layouts.",
      details:
        "Built as my second web development project, this is a responsive front-end clone of Meta’s homepage using pure HTML5 and CSS3. It focuses on layout fundamentals—featuring a sticky background video hero, product showcase grid, newsroom cards, multi-column footer, and responsive styling across desktop, tablet, and mobile screens.",
      features: [
        [
          "Sticky Background Video Hero",
          "Layered sticky media hero transitioning smoothly into product showcase panels."
        ],
        [
          "Responsive Multi-Column Layout",
          "Balanced product grid, newsroom cards, and footer adapted across desktop, tablet, and mobile."
        ]
      ],
      tools: ["HTML5", "CSS3", "Vercel"],
      live: "https://metaclonebyaman.vercel.app/",
      github: "https://github.com/amanthakur-dev08/Meta_Clone"
    }
  ],
  skills: [
    { name: "React", type: "Frontend UI library", category: "Frontend", key: "react" },
    { name: "JavaScript", type: "Dynamic web logic", category: "Frontend", key: "js" },
    { name: "HTML5", type: "Semantic markup", category: "Frontend", key: "html" },
    { name: "CSS3", type: "Modern responsive styling", category: "Frontend", key: "css" },
    { name: "Java", type: "Problem solving · DSA", category: "Languages & AI", key: "java" },
    { name: "Python", type: "AI & Machine Learning", category: "Languages & AI", key: "python" },
    { name: "Figma", type: "UI/UX design & prototyping", category: "Design", key: "figma" }
  ],
  contacts: [
    {
      label: "Email",
      value: "anmolsinghg028@gmail.com",
      url: "mailto:anmolsinghg028@gmail.com",
      copyable: true,
      hint: "Direct mail",
      icon: "mail"
    },
    {
      label: "Phone",
      value: "+91 76188 94718",
      copyValue: "+917618894718",
      url: "tel:+917618894718",
      copyable: true,
      hint: "Call or message",
      icon: "phone"
    },
    {
      label: "GitHub",
      value: "@amanthakur-dev08",
      url: "https://github.com/amanthakur-dev08",
      external: true,
      hint: "Source code & repos",
      icon: "github"
    },
    {
      label: "LinkedIn",
      value: "Aman Kumar",
      url: "https://www.linkedin.com/in/aman-kumar-19b723456",
      external: true,
      hint: "Connect professionally",
      icon: "linkedin"
    },
    {
      label: "Instagram",
      value: "@_.amanthakurrr_",
      url: "https://www.instagram.com/_.amanthakurrr_/?hl=en",
      external: true,
      hint: "Say hello",
      icon: "instagram"
    },
    {
      label: "LeetCode",
      value: "70+ Problems Solved",
      url: "https://leetcode.com/u/Aman_Thakur_028/",
      external: true,
      hint: "Java DSA profile",
      icon: "leetcode"
    }
  ]
};
