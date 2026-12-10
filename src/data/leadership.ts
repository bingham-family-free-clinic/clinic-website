/**
 * Content for the "Clinic Leadership" page (/about/leadership).
 * Structured the same way as data/board.ts: one roster array, rendered
 * as full profile cards (photo, title, collapsible bio).
 *
 * Everyone lives in the same `members` array. Set `isAlumni: true` on
 * a person to move them from the current roster (BoardGrid, at the
 * top of the page) into the Alumni section (AlumniGrid, at the
 * bottom) — that single flag is the only change needed. The Alumni
 * section disappears automatically on the page if nobody currently
 * has `isAlumni: true`.
 *
 * Each bio is this person's "why" statement — why they serve at the
 * clinic — written as separate paragraphs separated by newlines. It
 * renders under a "Why I serve" label on the card (see BoardCard's
 * `bioLabel` prop), so write it in the member's voice, not as a
 * third-person biography.
 *
 * `statusNote` is optional — a short disclosure shown on the closed card
 * (e.g. an alumni who still volunteers outside a leadership role).
 *
 * `roleExplanation` is optional — a short sentence or two on how this
 * person's role contributes to the clinic's mission. It renders inside
 * the card's collapsible bio, so it's only visible once expanded, not
 * on the closed card.
 */

export interface TeamMember {
  name: string;
  title?: string;
  /** Path under /images, e.g. "/images/bio1.webp". */
  image: string;
  bio: string;
  /** Short sentence or two on how this role contributes to the mission. Shown only when the card is expanded. */
  roleExplanation?: string;
  /** Set true to list this person under "Alumni" instead of the current roster. */
  isAlumni?: boolean;
  /** Short disclosure shown on the card itself (visible without expanding), e.g. an alumni who still volunteers. */
  statusNote?: string;
}

export const heading = "Bingham Family Clinic Leadership";
export const alumniHeading = "Alumni";

export const members: TeamMember[] = [
  {
    name: "Kirk Woodward, MD",
    title: "CEO / CMO",
    image: "/images/kirk.webp",
    bio: "WHY: I believe at the center of every primary care provider is the desire to care for people. Having the opportunity to provide a free clinic where our friends and neighbors can access care is really at the heart of primary cares values.",
    roleExplanation: "Provides both the strategic and clinical leadership of the free clinic, overseeing its mission, operations, finances, partnerships, and medical quality",
    // isAlumni: true,
  },
  {
    name: "Sherilee Woodward",
    title: "Executive Director",
    image: "/images/sherilee.webp",
    bio: "WHY: I am passionate about people and volunteering. The Bingham Family Clinic provides me with the privilege of serving others in a way that connects with my soul. I believe strong families are the foundation of strong communities.",
    roleExplanation: "Leads the free clinic's strategy, operations, and growth to ensure sustainable, high-quality patient care.",
  },
  {
    name: "Darrell Stacey, MD",
    title: "Medical Director",
    image: "/images/darrell_stacey.png",
    bio: "WHY: Feeling like he’s greatly blessed in his life, Doctor Stacey is overjoyed to be able to give back and try to bless the lives of other people by serving at the Bingham Family Clinic. Loretta is the first to say that having this opportunity to serve has added meaning and joy to his life.",
    roleExplanation: "Oversees the clinic's medical operations, ensuring safe, high-quality patient care and supporting providers in clinical decision-making.",
    // isAlumni: true,
  },
  {
    name: "Bryant Marchant, MD",
    title: "Medical Director",
    image: "/images/marchant.webp",
    bio: "WHY: After a career spent caring for soldiers, families, and patients from many walks of life, he hopes to bring his experience and genuine love for people to the Bingham Family Clinic. He sees the BFC as a wonderful opportunity to continue doing the things he loves most about medicine—caring for people, teaching students, and giving back.  His goal is to treat each person he meets as though they are the reason he is volunteering that day.",
    roleExplanation: "Oversees the clinic's medical operations, ensuring safe, high-quality patient care and supporting providers in clinical decision-making.",
    // isAlumni: true,
  },
  {
    name: "Aubrey Taylor Munk, PA-C",
    title: "Clinic Director",
    image: "/images/aubrey_monk.webp",
    bio: "I have always felt a pull to be involved in caring for others. I think if everyone spent more of their time in the service of others, the world would be a much better place. I also strongly believe everyone deserves access to compassionate, quality healthcare,regardless of their circumstances. BFC gives me the opportunity to build meaningful relationships with patients, support their health, and help make a positive difference in my own community.",
    roleExplanation: "Leads the clinic's day-to-day operations and clinical programs, ensuring effective, high-quality patient care.",
    // isAlumni: true,
  },
  {
    name: "Kristen Skinner, MLS",
    title: "Lab Director",
    image: "/images/kristen_skinner.webp",
    bio: "WHY: I strongly believe that quality, reliable healthcare should be available to anyone who needs it. Having worked as a medical laboratory scientist in hospital, educational, and clinic settings I’ve seen firsthand how important lab values are in making healthcare decisions. Because of this two of my passions are medical laboratory science and healthcare education. At the Bingham Family Clinic I can extend that passion into something that brings value to the community around me.",
    roleExplanation: "Oversees the clinic's laboratory operations, ensuring accurate, timely, and compliant testing while maintaining high standards of quality and patient safety.",
    // isAlumni: true,
  },
  {
    name: "Kayla Crapo",
    title: "Administrative Assistant",
    image: "/images/kayla_crapo.webp",
    bio: "WHY: I began here as a service missionary, painting walls and building shelves, but along the way, I fell in love with the mission of the clinic. I’ve had the opportunity to grow alongside the clinic, learning new skills, taking on new challenges, and seeing firsthand the difference this work makes. Being part of something that continues to grow and provide such meaningful care and support to our community has been incredibly rewarding. I’m grateful to keep learning, growing, and contributing to a mission that truly makes a difference in the lives of others.",
    roleExplanation: "Supports the Executive Director by coordinating administrative operations, communications, scheduling, and organizational priorities to keep the clinic running efficiently.",
    // isAlumni: true,
  },
  {
    name: "Elise Dowdle",
    title: "Volunteer Coordinator",
    image: "/images/elise_dowdle.webp",
    bio: "WHY: I have always loved the healthcare field because of its ability to lift people up and change lives. Small acts of service can make someone feel cared for, supported, and valued. Every small thing we do in the clinic makes a real impact on both our patients and our volunteers. Through serving here, I have seen the growth of others as well as my own. I feel so grateful to be a part of the good work being done here at the clinic and to experience the joy that comes from it.",
    roleExplanation: "Oversees volunteer recruitment, onboarding, records, and personnel processes to support an effective and engaged workforce.",
    // isAlumni: true,
  },
  {
    name: "Joshua Kent",
    title: "Systems Coordinator",
    image: "/images/joshua_kent.webp",
    bio: "WHY: This is a valuable opportunity to give back to my hometown. I've seen first hand the difference the clinic has made in many lives—patients, volunteers, and mine. I'm invested in the mission, because I want to expand these opportunities for others.",
    roleExplanation: "Oversaw the clinic's technology, information systems, data, and other operational support functions to improve efficiency and organizational effectiveness.",
    statusNote: "Joshua no longer serves in a leadership role but continues to volunteer with the clinic.",
    isAlumni: true,
  },
  {
    name: "Clark Rowley",
    title: "Communications Coordinator",
    image: "/images/clark_rowley.png",
    bio: "",
    roleExplanation: "Manages the clinic's communications, including public relations, social media, and community outreach to ensure consistent and effective information dissemination.",
    // isAlumni: true,
  },
  {
    name: "Joseph Tremblay",
    title: "Facilities Coordinator",
    image: "/images/joseph_tremblay.webp",
    bio: "WHY: I am passionate about serving and helping people in the community. I enjoy using my skills and talents to help and serve others.",
    roleExplanation: "Oversees the clinic's facilities, equipment, and maintenance to ensure a safe, functional, and welcoming environment.",
    // isAlumni: true,
  },
  {
    name: "Jacob Stuart",
    title: "Systems Coordinator",
    image: "/images/jake.png",
    bio: "WHY: I love healthcare and serving people in our community who need it most. At the Bingham Family Clinic, I get to work alongside dedicated leaders and volunteers aligned under a meaningful mission. I hope to solve the behind-the-scenes challenges that can get in the way of care, so our physicians and volunteers can focus on serving patients. It’s rewarding to use and learn skills to help the clinic provide valuable care.",
    roleExplanation: "Oversaw the clinic's technology, information systems, data, and other operational support functions to improve efficiency and organizational effectiveness.",
    // isAlumni: true,
  },
  {
    name: "Bonnie Jensen",
    image: "/images/bonnie.webp",
    title: "",
    bio: "",
  },
  {
    name: "Michael Bingham",
    image: "/images/michael.webp",
    title: "",
    bio: "",
  },
];
