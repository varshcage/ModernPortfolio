export interface Certification {
  title: string;
  issuer: string;
  platform: string;
  type: string;
  /** Optional: paste your edX / Credly verification link here and a link icon will appear */
  url?: string;
}

export const certifications: Certification[] = [
  {
    title: "Data Science: Building Machine Learning Models",
    issuer: "Harvard University",
    platform: "edX",
    type: "Verified Certificate",
  },
  {
    title: "Introduction to Prompt Engineering",
    issuer: "IBM",
    platform: "edX",
    type: "Verified Certificate",
  },
];
