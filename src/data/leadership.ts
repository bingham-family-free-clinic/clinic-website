/** Content for the combined Clinic Leadership page. */

export interface TeamMember {
  name: string;
  title: string;
  /** Path under /images, or an empty string when no portrait is available. */
  image: string;
  /** First-person service statement, when available. */
  bio: string;
  /** Brief summary of responsibilities, when available. */
  roleExplanation?: string;
}

export const heading = "Clinic Leadership";
export const boardHeading = "Board of Directors";
export const clinicLeadersHeading = "Clinic Leadership Team";

export const boardMembers: TeamMember[] = [
  {
    name: "Kirk Woodward, M.D.",
    title: "CEO-CMO",
    image: "/images/kirk.webp",
    bio: "I believe at the center of every primary care provider is the desire to care for people. Having the opportunity to provide a free clinic where our friends and neighbors can access care is really at the heart of primary care’s values.",
    roleExplanation: "Provides strategic and clinical leadership for the clinic, including its operations, partnerships, and medical quality.",
  },
  {
    name: "Sherilee Woodward",
    title: "Executive Director",
    image: "/images/sherilee.webp",
    bio: "I am passionate about people and volunteering. The Bingham Family Clinic provides me with the privilege of serving others in a way that connects with my soul. I believe strong families are the foundation of strong communities.",
    roleExplanation: "Leads the clinic’s strategy, operations, and growth to support sustainable, high-quality patient care.",
  },
  {
    name: "Marc Bingham",
    title: "Founder, Board Member",
    image: "/images/marc.webp",
    bio: "",
  },
  {
    name: "Deborah Bingham",
    title: "Founder, Board Member",
    image: "/images/debbie.webp",
    bio: "",
  },
  {
    name: "Michael Bingham",
    title: "Founder",
    image: "/images/michael.webp",
    bio: "I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves, and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
  },
  {
    name: "Gina Bingham",
    title: "Founder, Board Member, Assistant Lab Director",
    image: "/images/gina.webp",
    bio: "I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves, and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
  },
  {
    name: "Darrell Stacey, M.D.",
    title: "Board Member, Medical Director",
    image: "/images/darrell_stacey.png",
    bio: "Feeling greatly blessed in his life, Dr. Stacey is grateful for the opportunity to give back and serve others at the Bingham Family Clinic. He says this service has added meaning and joy to his life.",
    roleExplanation: "Oversees the clinic’s medical operations and supports providers in delivering safe, high-quality patient care.",
  },
  {
    name: "Michael McKay, MAcc",
    title: "Treasurer",
    image: "/images/mckay.webp",
    bio: "I serve with The Bingham Family Clinic because it is dedicated to helping individuals and families in need of quality medical care. I can’t think of a better way to support our community’s health and well-being.",
    roleExplanation: "Oversees financial stewardship to support the clinic’s mission and responsible use of its resources.",
  },
  {
    name: "Bonnie Jensen",
    title: "Secretary",
    image: "/images/bonnie.webp",
    bio: "I care deeply about ensuring that families in our community have access to healthcare when they need it most. I serve with The Bingham Family Clinic because I believe in its mission of providing free, compassionate medical care to those who might otherwise go without.",
  },
];

export const clinicLeaders: TeamMember[] = [
  {
    name: "Bryant Marchant, M.D.",
    title: "Medical Director",
    image: "/images/marchant.webp",
    bio: "After a career spent caring for soldiers, families, and patients from many walks of life, I hope to bring my experience and genuine love for people to the Bingham Family Clinic. The clinic is a wonderful opportunity to continue caring for people, teaching students, and giving back.",
    roleExplanation: "Oversees clinical operations and supports providers in clinical decision-making.",
  },
  {
    name: "Aubrey Taylor Munk, PA-C",
    title: "Clinic Director",
    image: "/images/aubrey_monk.webp",
    bio: "I believe everyone deserves access to compassionate, quality healthcare, regardless of their circumstances. BFC gives me the opportunity to build meaningful relationships with patients, support their health, and make a positive difference in my community.",
    roleExplanation: "Leads day-to-day clinic operations and clinical programs to support effective, high-quality patient care.",
  },
  {
    name: "Bruce Woolley, Pharm.D.",
    title: "Pharmacy Director",
    image: "",
    bio: "",
  },
  {
    name: "Dix Densley, DDS",
    title: "Dental Director",
    image: "",
    bio: "",
  },
];
