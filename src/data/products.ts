export interface Product {
  id: string;
  name: string;
  description: string;
  // price: number;
  image: string;
  category: string;
  benefits: string[];
  // weight: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Spirulina Powder",
    description: "Pure, organic spirulina powder packed with proteins, vitamins, and minerals. Rich in antioxidants and chlorophyll.",
    // price: 899,
    image: "/images/spirulina-powder.jpg",
    category: "Spirulina",
    benefits: ["High Protein Content", "Rich in Iron", "Boosts Immunity", "Natural Energy"],
    // weight: ""
  },
  {
    id: "2",
    name: "Spirulina Tablets",
    description: "Convenient spirulina tablets for daily nutrition. Easy to consume and perfect for busy lifestyles.",
    // price: 799,
    image: "/images/spirulina-tablets.jpg",
    category: "Spirulina",
    benefits: ["Convenient Dosage", "Digestive Health", "Antioxidant Rich", "100% Natural"],
    // weight: "60 tablets"
  },
  {
    id: "3",
    name: "Spirulina Mother Culture",
    description: "Live spirulina culture for growing your own fresh spirulina at home. Includes growing instructions.",
    // price: 1499,
    image: "/images/spirulina-culture.jpg",
    category: "Spirulina",
    benefits: ["Fresh Harvest", "Cost Effective", "Educational", "Sustainable"],
    // weight: "Starter Kit"
  },
  {
    id: "4",
    name: "Organic Moringa Powder",
    description: "Premium moringa leaf powder from organic farms. Known as the 'miracle tree' for its nutritional benefits.",
    // price: 649,
    image: "/images/moringa-powder.jpg",
    category: "Moringa",
    benefits: ["92 Nutrients", "Anti-inflammatory", "Blood Sugar Support", "Energy Boost"],
    // weight: "100g"
  },
  {
    id: "5",
    name: "Moringa Dry Leaves",
    description: "Naturally dried moringa leaves perfect for teas and cooking. Retains all natural nutrients.",
    // price: 449,
    image: "/images/moringa-leaves.jpg",
    category: "Moringa",
    benefits: ["Natural Tea", "Cooking Ingredient", "Vitamin Rich", "Organic"],
    // weight: "50g"
  },
  {
    id: "6",
    name: "Moringa Tablets",
    description: "Concentrated moringa tablets providing all the benefits of moringa in convenient tablet form.",
    // price: 599,
    image: "/images/moringa-tablets.jpg",
    category: "Moringa",
    benefits: ["Easy Consumption", "Concentrated Nutrition", "Daily Supplement", "Vegan Friendly"],
    // weight: "60 tablets"
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};