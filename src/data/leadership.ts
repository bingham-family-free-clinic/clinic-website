/** People featured on the Clinic Leadership and Clinic Key Staff pages. */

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

export const boardHeading = "Clinic Leadership";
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
  "Meet the staff who manage the clinic’s day-to-day operations and lead the volunteer teams delivering care, coordinating people and services to keep the clinic running smoothly.";

export const keyStaff: TeamMember[] = [
  {
    name: "Bryant Marchant, M.D.",
    title: "Medical Director",
    image: "/images/marchant.webp",
    bio: "After a career spent caring for soldiers, families, and patients from many walks of life, I’m glad to bring my experience and love of people to the Bingham Family Clinic. Volunteering lets me keep caring for people, teaching students, and giving back. I aim to treat each person I meet as though they are the reason I’m volunteering that day.",
    roleExplanation: "Oversees the clinic’s medical operations, supports providers in clinical decision-making, and helps maintain safe, high-quality care.",
  },
  {
    name: "Aubrey Taylor Munk, PA-C",
    title: "Clinic Director",
    image: "/images/aubrey_monk.webp",
    bio: "I’ve always felt drawn to caring for others, and I believe everyone deserves compassionate, quality healthcare regardless of circumstance. The clinic lets me build meaningful relationships with patients, support their health, and make a positive difference in my community.",
    roleExplanation: "Coordinates the clinic’s daily operations and clinical programs to help patients receive effective, high-quality care.",
  },
  {
    name: "Bruce Woolley, Pharm.D.",
    title: "Pharmacy Director",
    image: "",
    bio: "",
    roleExplanation: "Oversees pharmacy operations, medication safety, and dispensing workflows, and coordinates with providers to support appropriate patient care.",
  },
  {
    name: "Dix Densley, DDS",
    title: "Dental Director",
    image: "",
    bio: "",
    roleExplanation: "Oversees the clinic’s dental operations, supports providers in clinical decision-making, and helps ensure safe, high-quality dental care.",
  },
  {
    name: "Kristen Skinner, MLS",
    title: "Lab Director",
    image: "/images/kristen_skinner.webp",
    bio: "I believe reliable healthcare should be available to everyone. My experience in hospital, educational, and clinic laboratories has shown me how important accurate lab results are to care decisions. I’m glad to bring my interests in laboratory science and healthcare education to benefit our community.",
    roleExplanation: "Oversees laboratory operations, including accurate and timely testing, quality standards, compliance, and patient safety.",
  },
  {
    name: "Kayla Crapo",
    title: "Administrative Assistant",
    image: "/images/kayla_crapo.webp",
    bio: "I began serving at the clinic as a service missionary, helping with projects around the building, and grew to care deeply about its work. I’m grateful for the chance to keep learning, take on new challenges, and help the clinic provide meaningful care and support to our community.",
    roleExplanation: "Supports the Executive Director by coordinating administrative work, communications, scheduling, and organizational priorities.",
  },
  {
    name: "Elise Dowdle",
    title: "Volunteer Coordinator",
    image: "/images/elise_dowdle.webp",
    bio: "I’ve always loved healthcare and its ability to lift people up. Small acts of service can help someone feel cared for and valued. I’m grateful to be part of a clinic where our work supports both patients and volunteers, and where I can keep learning and growing through service.",
    roleExplanation: "Coordinates volunteer recruitment, onboarding, records, and personnel processes to help maintain an engaged and prepared team.",
  },
  {
    name: "Joseph Tremblay",
    title: "Facilities Coordinator",
    image: "/images/joseph_tremblay.webp",
    bio: "I care about serving and helping people in my community. I enjoy using my skills and time to support others.",
    roleExplanation: "Coordinates facilities, equipment, and maintenance so the clinic remains safe, functional, and welcoming.",
  },
  {
    name: "Jake Stuart",
    title: "Systems Coordinator",
    image: "/images/jake.png",
    bio: "I care about healthcare and serving people in our community. I enjoy solving behind-the-scenes challenges so clinicians and volunteers can focus on patients, and I’m glad to keep learning skills that help the clinic provide care.",
    roleExplanation: "Coordinates technology, information systems, data, and operational support to help the clinic work efficiently.",
  },
  {
    name: "Clark Rowley",
    title: "Communications Coordinator",
    image: "/images/clark_rowley.png",
    bio: "I enjoy helping people find clear, useful information about the clinic and its services. Good communication helps patients, volunteers, and community partners know how to connect and take part.",
    roleExplanation: "Coordinates public relations, social media, and community communications so people can stay informed about the clinic.",
  },
  {
    name: "Trey Jones, CMI-Spanish",
    title: "Patient Navigator Coordinator",
    image: "/images/trey_jones.webp",
    bio: "I believe equitable healthcare depends on language access. Through the Patient Navigator Program, I help volunteers bridge language, cultural, and familiarity gaps with professionalism and compassion.",
    roleExplanation: "Trains and supports patient navigator volunteers through onboarding, competency assessments, interviews, and quality standards for ethical, effective interpretation.",
  },
  {
    name: "Jonathon Gee",
    title: "Quality and Training Coordinator",
    image: "/images/jonathon_gee.png",
    bio: "The song \"Because I Have Been Given Much\" aptly describes why I volunteer here. I have been greatly blessed, and want to use those blessings to help others.",
    roleExplanation: "Ensuring each volunteer is trained and provides the quality care that each patient deserves.",
  },
];

/** Former key staff displayed in the alumni section of the Key Staff page. */
export const keyStaffAlumni: TeamMember[] = [
  {
    name: "Joshua Kent",
    title: "Systems Coordinator",
    image: "/images/joshua_kent.webp",
    bio: "WHY: This is a valuable opportunity to give back to my hometown. I've seen first hand the difference the clinic has made in many lives—patients, volunteers, and mine. I'm invested in the mission, because I want to expand these opportunities for others.",
    roleExplanation: "Oversees the clinic's technology, information systems, data, and other operational support functions to improve efficiency and organizational effectiveness.",
    statusNote: "* Still serving at the clinic",
  },
  {
    name: "Josiah Lee",
    title: "Patient Navigator Coordinator",
    image: "/images/josiah_lee.webp",
    bio: "WHY: I love seeing peoples faces light up once they find out they can finally get the care they need or when you speak to them in their native language. Connecting with patients through their unique cultures is something I’m grateful I can do at the Bingham Family Clinic. While our time may not be much, it really makes a difference in our patients lives. Our mission is to serve our fellow man, and I’m here for it.",
    roleExplanation: "Trains and supports patient navigator volunteers through onboarding, competency assessments, interviews, and quality standards for ethical, effective interpretation.",
    statusNote: "* Still serving at the clinic",
  },
];
