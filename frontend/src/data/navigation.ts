export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export const navigationLinks: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Certificate & Awards",
    href: "/certifications",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Private Label",
        href: "/services/private-label",
      },
      {
        label: "Contract Manufacturing",
        href: "/services/contract-manufacturing",
      },
      {
        label: "Custom Formulations",
        href: "/services/custom-formulation",
      },
      {
        label: "End-to-End Brand Launch",
        href: "/services/end-to-end-brand-launch",
      },
      {
        label: "Overview of Solutions",
        href: "/services",
      },
    ],
  },
  {
    label: "Product Range",
    href: "/products",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];
