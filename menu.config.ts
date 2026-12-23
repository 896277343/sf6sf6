export const mainMenu = {
  Products: "/products",
  Applications: "/applications",
  "Factory & Quality": "/factory-quality",
  Resources: "/resources",
  Contact: "/contact",
} as const;

export const contentMenu = {
  "SF6 gas handling guide": "/resources/sf6-gas-handling",
  "Leak detection guide": "/resources/sf6-leak-detection",
  "Equipment selection": "/contact",
} as const;

export const menuLabel = (key: string) => key;
