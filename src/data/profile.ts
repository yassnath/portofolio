import { Github, Linkedin, Mail } from "lucide-react";

export type Language = "en" | "in";

export const profile = {
  name: "Andreas Natanael Irawan",
  shortName: "Andreas Natanael",
  location: "Malang, Indonesia",
  email: "andreasnath04@gmail.com",
  linkedin: "https://www.linkedin.com/in/andreasnatanaelirawan",
  github: "https://github.com/yassnath",
  siteUrl: "https://andreas-nath.vercel.app",
  gpa: "3.86",
};

export const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
];
