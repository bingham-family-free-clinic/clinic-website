/** Content for the combined Clinic Leadership page. */

export interface TeamMember {
  name: string;
  title: string;
  /** Path under /images, or an empty string when no portrait is available. */
  image: string;
  /** First-person service statement, when available. */
  bio: string;
  /** Optional override for the shared profile statement label. */
  bioLabel?: string;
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
    name: "Marc Bingham",
    title: "Founder",
    image: "/images/marc.webp",
    bioLabel: "",
    bio: "Marc Bingham, along with his wife, Deborah Bingham, are the Founders of the Bingham Family Clinic. Marc brings with him a lifetime of entrepreneurial success, community investment, and dedication to improving the lives of families across Utah and beyond.\nMr. Bingham co-founded Blue Diamond Capital in 2007 after selling the majority interest in his previous company, Phone Directories Company (PDC). Blue Diamond Capital manages a diverse portfolio across the United States and Canada, with investments in public securities, private equity, and real estate—including hospitality, retail, residential construction, multifamily, and office projects. Blue Diamond has also had successful exits in storage and industrial real estate.\nBefore Blue Diamond, Marc founded Phone Directories Company in 1971 and guided its growth into a nationally recognized enterprise. Under his leadership, PDC expanded to more than 700 employees, $75 million in annual revenues, and operations in 18 states and throughout Canada.\nAs Founder of the Bingham Family Clinic, Marc continues his lifelong mission of service by helping create a place where families can access compassionate, high-quality care, guided by the same values of innovation, integrity, and community that have shaped his career and philanthropy.",
  },
  {
    name: "Deborah Bingham",
    title: "Founder",
    image: "/images/debbie.webp",
    bioLabel: "",
    bio: "Deborah Bingham, along with her husband Marc Bingham, are the Founders of the Bingham Family Clinic. Deborah brings decades of leadership, service, and community engagement to advance compassionate healthcare.\nMrs. Bingham co-founded Blue Diamond Capital in 2007 and serves as President and Chair of the Marc C. and Deborah H. Bingham Foundation, a charitable organization funded through the past success of Phone Directories Company (PDC) and the current and future endeavors of Blue Diamond Capital.\nShe has served on the Board of Trustees at Utah Valley University and spent nine years on the Utah Valley University Foundation Board, including four years as Chair. During her tenure, she oversaw significant fundraising initiatives that doubled annual contributions, expanded donor engagement, and funded milestone projects.\nAt the Bingham Family Clinic, Deborah applies her lifelong dedication to service, leadership, and community building to ensure that families receive quality care and compassionate support.",
  },
  {
    name: "Gina Bingham",
    title: "Founder",
    image: "/images/gina.webp",
    bio: "I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves, and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
  },
  {
    name: "Darrell Stacey, M.D.",
    title: "Medical Director",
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
];

export const clinicLeaders: TeamMember[] = [
  {
    name: "Sherilee Woodward",
    title: "Executive Director",
    image: "/images/sherilee.webp",
    bio: "I am passionate about people and volunteering. The Bingham Family Clinic provides me with the privilege of serving others in a way that connects with my soul. I believe strong families are the foundation of strong communities.",
    roleExplanation: "Leads the clinic’s strategy, operations, and growth to support sustainable, high-quality patient care.",
  },
  {
    name: "Michael Bingham",
    title: "Founder",
    image: "/images/michael.webp",
    bio: "I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves, and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
  },
  {
    name: "Bonnie Jensen",
    title: "Secretary",
    image: "/images/bonnie.webp",
    bio: "I care deeply about ensuring that families in our community have access to healthcare when they need it most. I serve with The Bingham Family Clinic because I believe in its mission of providing free, compassionate medical care to those who might otherwise go without.",
  },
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
