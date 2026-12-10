/**
 * Content for the "Meet the Board" page (/about/board).
 * Each bio is written as separate paragraphs, separated by newlines.
 */

export interface BoardMember {
  name: string;
  title: string;
  /** Path under /images, e.g. "/images/bio1.webp". */
  image: string;
  bio: string;
}

export const heading = "Bingham Family Clinic Board of Directors";

export const members: BoardMember[] = [
  {
    name: "Kirk Woodward, M.D.",
    title: "Board of Directors",
    image: "/images/kirk.webp",
    bio: "Kirk Woodward M.D. brings a distinguished blend of clinical expertise, compassionate care, and decades of real-world experience to the Bingham Family Clinic. As a dedicated physician, he has served countless individuals and families with integrity, precision and heart.\nBeyond his clinical practice, Dr. Woodward is an advocate for education and community health. He has mentored future healthcare professionals, participated in service-driven medical initiatives, and consistently contributed to advancing healthcare delivery through thoughtful leadership and innovation.\nWHY: I believe at the center of every primary care provider is the desire to care for people. Having the opportunity to provide a free clinic where our friends and neighbors can access care is really at the heart of primary cares values.",
  },
  {
    name: "Marc Bingham, BS",
    title: "Founder",
    image: "/images/marc.webp",
    bio: "Marc Bingham, along with his wife, Deborah Bingham, are the Founders of the Bingham Family Clinic. Marc brings with him a lifetime of entrepreneurial success, community investment, and dedication to improving the lives of families across Utah and beyond.\nMr. Bingham co-founded Blue Diamond Capital in 2007 after selling the majority interest in his previous company, Phone Directories Company (PDC). Blue Diamond Capital manages a diverse portfolio across the United States and Canada, with investments in public securities, private equity, and real estate—including hospitality, retail, residential construction, multifamily, and office projects. Blue Diamond has also had successful exits in storage and industrial real estate.\nBefore Blue Diamond, Marc founded Phone Directories Company in 1971 and guided its growth into a nationally recognized enterprise. Under his leadership, PDC expanded to more than 700 employees, $75 million in annual revenues, and operations in 18 states and throughout Canada.\nAs Founder of the Bingham Family Clinic, Marc continues his lifelong mission of service by helping create a place where families can access compassionate, high-quality care, guided by the same values of innovation, integrity, and community that have shaped his career and philanthropy.",
  },
  {
    name: "Deborah Bingham",
    title: "Founder",
    image: "/images/debbie.webp",
    bio: "Deborah Bingham, along with her husband Marc Bingham, are the Founders of the Bingham Family Clinic. Deborah brings decades of leadership, service, and community engagement to advance compassionate healthcare.\nMrs. Bingham co-founded Blue Diamond Capital in 2007 and serves as President and Chair of the Marc C. and Deborah H. Bingham Foundation, a charitable organization funded through the past success of Phone Directories Company (PDC) and the current and future endeavors of Blue Diamond Capital.\nShe has served on the Board of Trustees at Utah Valley University and spent nine years on the Utah Valley University Foundation Board, including four years as Chair. During her tenure, she oversaw significant fundraising initiatives that doubled annual contributions, expanded donor engagement, and funded milestone projects.\nAt the Bingham Family Clinic, Deborah applies her lifelong dedication to service, leadership, and community building to ensure that families receive quality care and compassionate support.",
  },
  {
    name: "Darrell Stacey, M.D.",
    title: "Medical Director",
    image: "/images/darrell_stacey.png",
    bio: "WHY: Feeling like he’s greatly blessed in his life, Doctor Stacey is overjoyed to be able to give back and try to bless the lives of other people by serving at the Bingham Family Clinic. Loretta is the first to say that having this opportunity to serve has added meaning and joy to his life.",
  },
  {
    name: "Michael McKay, MAcc",
    title: "Treasurer",
    image: "/images/mckay.webp",
    bio: "Michael McKay serves as Treasurer of The Bingham Family Clinic where he oversees the clinic's financial stewardship to support its mission of providing free medical care to families in need. With a strong background in accounting, tax compliance, and financial reporting, he ensures the clinic's resources are managed responsibly and sustainably to maximize impact in the community.\nProfessionally, Mr. McKay is Chief Accounting Officer at Blue Diamond Capital, where he leads financial reporting, tax planning, and compliance. He holds a bachelor's degree in accounting from Brigham Young University and a master's degree in accounting from the University of Utah.\nWHY: I serve with The Bingham Family Clinic because it is dedicated to helping individuals and families in need of quality medical care. I can't think of a better way to support our community's health and wellbeing.",
  },
  {
    name: "Gina Bingham, BS",
    title: "Volunteer",
    image: "/images/gina.webp",
    bio: "Gina Bingham is an active philanthropist with a desire to provide help focused on healthcare, education and animal rescue.\nGina Bingham is active as a mother, in her church and as a kitten foster with the South Utah County shelter. Her love of animals began at a young age and continues through today. Her most successful foster was a farm boy from Box Elder county.\nShe enjoys spending time with family, traveling the world, boating and serving in her community.\nWHY: I believe that we have been blessed in our life and in return we must be good stewards of what God has given us. I am grateful to be able to help others and believe that it is our responsibility to do so. One of the core elements of happiness in life is health. Health impacts the way a person lives, loves and serves. As stewards, we want to provide a path for those without means to receive care in a dignified manner so that they can enjoy the fruits of what life has to offer.",
  },
];
