// The build archive. To add a build, put a new entry at the TOP of this list.
export type Build = {
  slug: string;
  number: number;
  name: string;
  summary: string;
  tags: string[];
  body: { heading: string; text: string }[];
  link?: { label: string; url: string };
};

const product = (
  number: number, slug: string, name: string, summary: string, tags: string[], domain?: string,
): Build => ({
  slug, number, name, summary, tags, body: [],
  link: domain ? { label: domain, url: `https://${domain}` } : undefined,
});

export const BUILDS: Build[] = [
  {
    slug: "chitti",
    number: 7,
    name: "Chitti",
    summary: "An AI agent on my website that you can type or talk to.",
    tags: ["AI agent", "Voice", "Next.js"],
    body: [
      { heading: "What it does", text: "Chitti answers questions about my work or whatever you need help with. It can also move around the site: open a section or a post, point to a product, and draft a message to me." },
      { heading: "Built with", text: "Next.js, the browser's speech features and a Claude model." },
      { heading: "Rules", text: "It never claims to be me, books nothing for me, and never asks for passwords or card details." },
      { heading: "What I learned", text: "One question got just \"Done.\" back. An empty answer needs its own handling." },
    ],
    link: { label: "Talk to Chitti", url: "/" },
  },
  product(6, "tap-tap", "Tap Tap", "Turns a phone into a card and UPI terminal, with no extra hardware.", ["Payments", "UPI"]),
  product(5, "studentalumni", "StudentAlumni.ai", "A network that keeps students, alumni, colleges and mentors connected.", ["Students", "Alumni"], "studentalumni.ai"),
  product(4, "wehive", "WeHive", "Visas, study abroad and travel, with teams in Hyderabad, Bangalore and Princeton.", ["Visas", "Study abroad"], "wehive.co.in"),
  product(3, "codespectra", "CodeSpectra", "Technical assessments where candidates write real code and it is checked automatically.", ["Assessments", "Hiring"], "codespectra.ai"),
  product(2, "applylane", "ApplyLane", "Job search and visa sponsorship, with an AI agent called Otto.", ["Job search", "AI agent"]),
  product(1, "hyra", "Hyra", "An AI-first HR and applicant tracking system.", ["HR", "Hiring"], "hyra.org.in"),
];
