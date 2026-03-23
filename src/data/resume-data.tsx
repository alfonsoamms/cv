import { LinkedInIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Alfonso Martinez",
  initials: "AM",
  location: "Greater Boston, MA, US",
  locationLink: "https://www.google.com/maps/place/Boston,+MA",
  about: "Director of Product Management, Connected Networks at WellSky",
  summary:
    "Product leader with nearly 12 years of experience across healthcare, consulting, and growth-stage technology organizations. I have led product strategy and execution from manager to director level, including launching and scaling connected network and healthcare platform initiatives.",
  avatarUrl: "",
  personalWebsiteUrl: "https://www.linkedin.com/in/alfonsommartinez/",
  contact: {
    email: "",
    tel: "",
    social: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/alfonsommartinez/",
        icon: LinkedInIcon,
      },
    ],
  },
  education: [
    {
      school: "Massachusetts Institute of Technology - Sloan School of Management",
      degree: "Master of Business Administration (MBA)",
      start: "2018",
      end: "2020",
    },
    {
      school: "Bentley University",
      degree: "BS; BA, Economics & Finance",
      start: "",
      end: "",
    },
  ],
  work: [
    {
      company: "WellSky",
      link: "https://www.wellsky.com",
      badges: [],
      title: "Director Of Product Management",
      start: "2025",
      end: "Present",
      description:
        "Leading product management for Connected Networks initiatives and driving strategy, roadmap, and cross-functional execution.",
    },
    {
      company: "Capital Rx",
      link: "https://www.cap-rx.com",
      badges: [],
      title: "Director Of Product Management",
      start: "2022",
      end: "2024",
      description:
        "Led product direction and delivery for healthcare-focused software products, partnering across engineering, operations, and commercial teams.",
    },
    {
      company: "Capital Rx",
      link: "https://www.cap-rx.com",
      badges: [],
      title: "Product Manager",
      start: "2021",
      end: "2022",
      description:
        "Managed product initiatives in a high-growth environment, translating customer and business needs into shipped platform capabilities.",
    },
    {
      company: "Aetna (CVS Health)",
      link: "https://www.aetna.com",
      badges: [],
      title: "Product Development Manager",
      start: "2020",
      end: "2021",
      description:
        "Owned product development efforts focused on healthcare solutions and cross-functional delivery.",
    },
    {
      company: "auggi",
      link: "https://www.linkedin.com/company/auggi/",
      badges: ["Co-Founder"],
      title: "Co-Founder",
      start: "2019",
      end: "2020",
      description:
        "Co-founded a healthcare-oriented startup and helped shape early product vision and execution.",
    },
    {
      company: "athenahealth",
      link: "https://www.athenahealth.com",
      badges: [],
      title: "Sr. Business Development Associate",
      start: "2016",
      end: "2018",
      description:
        "Supported growth and strategic partnerships in healthcare technology.",
    },
    {
      company: "Accenture Strategy",
      link: "https://www.accenture.com/us-en/services/strategy-index",
      badges: [],
      title: "Strategy Consultant",
      start: "2015",
      end: "2016",
      description:
        "Delivered strategy engagements and advisory work across enterprise clients.",
    },
    {
      company: "Accenture",
      link: "https://www.accenture.com",
      badges: [],
      title: "Senior Analyst",
      start: "2013",
      end: "2015",
      description:
        "Provided analysis and research support for consulting programs and strategic initiatives.",
    },
  ],
  skills: [
    "Product Management",
    "Product Strategy",
    "Leadership",
    "Business Development",
    "Product Development",
    "Healthcare Technology",
    "Management",
  ],
  projects: [
    {
      title: "Connected Networks at WellSky",
      techStack: ["Product Leadership", "Healthcare", "Strategy"],
      description:
        "Leading connected network product initiatives to improve interoperability and outcomes.",
      link: {
        label: "wellsky.com",
        href: "https://www.wellsky.com",
      },
    },
    {
      title: "Platform Initiatives at Capital Rx",
      techStack: ["Director of Product", "Healthcare", "Platform"],
      description:
        "Directed roadmap and execution for scalable healthcare platform capabilities.",
      link: {
        label: "cap-rx.com",
        href: "https://www.cap-rx.com",
      },
    },
    {
      title: "Startup Product Build at auggi",
      techStack: ["Co-Founder", "Product", "Early Stage"],
      description:
        "Co-founded and shaped an early-stage healthcare product from concept through initial execution.",
      link: {
        label: "linkedin.com/company/auggi",
        href: "https://www.linkedin.com/company/auggi/",
      },
    },
  ],
} as const;
