import type { NavItem } from "../types";

/**
 * Site-wide configuration.
 * Single source of truth for the site name, logo, and primary navigation.
 * Header, Footer, and BaseLayout all read from here so a nav or branding
 * change only has to happen in one place.
 */

export const siteName = "Bingham Family Clinic";

export const siteDescription =
  "Free, community-focused healthcare for families in Utah County.";

export const logo = {
  src: "/images/image3.webp",
  alt: "Bingham Family Clinic",
};

export const flat_logo = {
  src: "/images/image4.webp",
  alt: "Bingham Family Clinic",
}

/**
 * Default social share image (Open Graph / Twitter), used by
 * BaseLayout when a page doesn't pass its own `ogImage`. Clinic
 * waiting room photo; dimensions are the real file dimensions.
 */
export const defaultOgImage = {
  src: "/images/image2.webp",
  alt: "Waiting room at Bingham Family Clinic",
  width: 4279,
  height: 2853,
};

/**
 * Primary navigation, used by the header (desktop + mobile).
 * All entries point at live routes — keep it that way when adding pages.
 */
export const navItems: NavItem[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About the Clinic", href: "/about" },
      { label: "Leadership Team", href: "/about/leadership" },
      { label: "Board of Directors", href: "/about/board" },
      { label: "Key Contributors", href: "/about/key-contributors" },
    ],
  },
  { label: "Classes", href: "/classes" },
  {
    label: "Donate",
    href: "/donate",
    children: [
      { label: "Donate", href: "/donate" },
      { label: "Wire Transfer", href: "/donate/wire-transfer" },
    ],
  },
  {
    label: "Volunteer",
    href: "/volunteer",
    children: [
      { label: "Volunteer", href: "/volunteer" },
      { label: "Volunteer Roles", href: "/volunteer/roles" },
      { label: "Apply to Volunteer", href: "/volunteer/apply" },
      { label: "Provider Application", href: "/volunteer/provider-apply" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [{ label: "Resource Booklets", href: "/resources" }],
  },
  { label: "Appointments", href: "/appointments" },
];
