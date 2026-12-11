/** People featured on the Board and Clinic Key Staff pages. */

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

export const boardHeading = "Board";
export const boardDescription =
  "Meet the people who provide steady oversight, set long-term priorities, and protect Bingham Family Clinic’s commitment to accessible, compassionate care.";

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
    roleExplanation: "Helps guide the clinic's long-term development and ensure its work remains rooted in community needs.",
  },
  {
    name: "Marc Bingham",
    title: "Founder",
    image: "/images/marc.webp",
    bio: "Marc Bingham, along with his wife, Debbie Bingham, founded the Bingham Family Clinic. Marc brings a lifetime of entrepreneurial success, community investment, and dedication to improving the lives of families across Utah and beyond.\nMr. Bingham co-founded Blue Diamond Capital in 2007 after selling the majority interest in his previous company, Phone Directories Company (PDC). Blue Diamond Capital manages a diverse portfolio across the United States and Canada.\nBefore Blue Diamond, Marc founded Phone Directories Company in 1971 and guided its growth into a nationally recognized enterprise. As a founder of the clinic, he helps sustain a place where families can access compassionate, high-quality care.",
  },
  {
    name: "Debbie Bingham",
    title: "Founder",
    image: "/images/debbie.webp",
    bio: "Debbie Bingham, along with her husband Marc, founded the Bingham Family Clinic. She brings decades of leadership, service, and community engagement to the work of expanding access to compassionate healthcare.\nMrs. Bingham co-founded Blue Diamond Capital and serves as President and Chair of the Marc C. and Deborah H. Bingham Foundation. She has served on the Board of Trustees at Utah Valley University and spent nine years on its Foundation Board, including four years as Chair.\nAt the clinic, Debbie draws on her lifelong commitment to service and community building to help ensure families receive quality care and support.",
  },
  {
    name: "Michael Bingham",
    title: "Founder",
    image: "/images/michael.webp",
    bio: "I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves, and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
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
    roleExplanation: "Oversees financial stewardship to support the clinic’s work and responsible use of its resources.",
  },
  {
    name: "Bonnie Jensen",
    title: "Secretary",
    image: "/images/bonnie.webp",
    bio: "I care deeply about ensuring that families in our community have access to healthcare when they need it most. I serve with The Bingham Family Clinic because I believe in its mission of providing free, compassionate medical care to those who might otherwise go without.",
  },
];

export const keyStaffHeading = "Clinic Key Staff";
export const keyStaffDescription =
  "Meet the staff who coordinate the clinic’s daily services and guide the volunteer teams who deliver care to our patients.";

export const keyStaff: TeamMember[] = [
  { name: "Bryant Marchant, M.D.", title: "Medical Director", image: "/images/marchant.webp", bio: "", roleExplanation: "Oversees clinical operations and supports providers in clinical decision-making." },
  { name: "Aubrey Taylor Munk, PA-C", title: "Clinic Director", image: "/images/aubrey_monk.webp", bio: "", roleExplanation: "Leads day-to-day clinic operations and clinical programs to support effective, high-quality patient care." },
  { name: "Bruce Woolley, Pharm.D.", title: "Pharmacy Director", image: "", bio: "" },
  { name: "Dix Densley, DDS", title: "Dental Director", image: "", bio: "" },
  { name: "Kristen Skinner", title: "", image: "/images/kristen_skinner.webp", bio: "" },
  { name: "Kayla Crapo", title: "", image: "/images/kayla_crapo.webp", bio: "" },
  { name: "Elise Dowdle", title: "", image: "/images/elise_dowdle.webp", bio: "" },
  { name: "Joseph Tremblay", title: "", image: "/images/joseph_tremblay.webp", bio: "" },
  { name: "Sturat", title: "", image: "", bio: "" },
  { name: "Clark Rowley", title: "", image: "/images/clark_rowley.png", bio: "" },
  { name: "Trey Jones", title: "", image: "/images/trey_jones.webp", bio: "" },
  { name: "Jonathon Gee", title: "Quality and Training Coordinator", image: "", bio: "" },
];
