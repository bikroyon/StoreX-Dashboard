import type { NavMenu, NavMenuItems } from "~/types/nav";

export const navMenu: NavMenu[] = [
  {
    heading: "General",
    items: [
      {
        title: "Home",
        icon: "i-lucide-home",
        link: "/",
      },
    ],
  },
  {
    heading: "Products",
    items: [
      {
        title: "All Products",
        icon: "i-lucide-home",
        link: "/products",
      },
      {
        title: "Add New Products",
        icon: "i-lucide-mail",
        link: "/products/add",
      },
      {
        title: "Products Variants",
        icon: "i-lucide-mail",
        link: "/products/variants",
      },
      {
        title: "Categories",
        icon: "i-lucide-home",
        link: "/products/categories",
      },
      {
        title: "Brands",
        icon: "i-lucide-home",
        link: "/products/brands",
      },
    ],
  },
  {
    heading: "Orders",
    items: [
      {
        title: "All Orders",
        icon: "i-lucide-home",
        link: "/products",
      },
    ],
  },
  {
    heading: "Settings",
    items: [
      {
        title: "Settings",
        icon: "i-lucide-settings",
        new: true,
        children: [
          {
            title: "Profile",
            icon: "i-lucide-circle",
            link: "/settings/profile",
          },
          {
            title: "Account",
            icon: "i-lucide-circle",
            link: "/settings/account",
          },
          {
            title: "Appearance",
            icon: "i-lucide-circle",
            link: "/settings/appearance",
          },
          {
            title: "Notifications",
            icon: "i-lucide-circle",
            link: "/settings/notifications",
          },
          {
            title: "Display",
            icon: "i-lucide-circle",
            link: "/settings/display",
          },
        ],
      },
    ],
  },
];

export const navMenuBottom: NavMenuItems = [

];
