// All Products Data with online images
export const allProducts = [
  // Formal Wear
  {
    id: 1,
    name: "Classic Business Suit",
    slug: "classic-business-suit",
    price: "$299.99",
    originalPrice: "$399.99",
    discount: 25,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1520975937040-3b1c3c9c8a5a?w=500&h=500&fit=crop", // business suit on hanger
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop", // suit details
    ],
    brand: "Calvin Klein",
    category: "formal",
    onSale: true,
    newArrival: false
  },
  {
    id: 2,
    name: "Premium Dress Shirt",
    slug: "premium-dress-shirt",
    price: "$89.99",
    originalPrice: "$119.99",
    discount: 25,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&h=500&fit=crop", // dress shirts folded
      "https://images.unsplash.com/photo-1523380744952-b7d4b3a3d8b0?w=500&h=500&fit=crop", // collar detail
    ],
    brand: "Tommy Hilfiger",
    category: "formal",
    onSale: true,
    newArrival: false
  },
  {
    id: 3,
    name: "Executive Blazer",
    slug: "executive-blazer",
    price: "$199.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1618354691468-2a988cf2fd22?w=500&h=500&fit=crop", // blazer on mannequin
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=500&fit=crop", // blazer texture
    ],
    brand: "Ralph Lauren",
    category: "formal",
    onSale: false,
    newArrival: true
  },
  {
    id: 4,
    name: "Formal Trousers",
    slug: "formal-trousers",
    price: "$79.99",
    originalPrice: "$99.99",
    discount: 20,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop", // trousers folded
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&h=500&fit=crop", // waistband detail
    ],
    brand: "Hugo Boss",
    category: "formal",
    onSale: true,
    newArrival: false
  },

  // Casual Wear
  {
    id: 5,
    name: "Vertical Striped Shirt",
    slug: "vertical-striped-shirt",
    price: "$79.99",
    originalPrice: "$99.99",
    discount: 20,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1551028719-6f0b6b8f6c68?w=500&h=500&fit=crop", // striped shirt flatlay
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop", // casual shirt rack
    ],
    brand: "Zara",
    category: "casual",
    onSale: true,
    newArrival: false
  },
  {
    id: 6,
    name: "Courage Graphic T-Shirt",
    slug: "courage-graphic-t-shirt",
    price: "$89.99",
    originalPrice: "$119.99",
    discount: 25,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=500&fit=crop", // graphic tee stack
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=500&fit=crop", // printed tee close
    ],
    brand: "Nike",
    category: "casual",
    onSale: true,
    newArrival: false
  },
  {
    id: 7,
    name: "Loose Fit Bermuda Shorts",
    slug: "loose-fit-bermuda-shorts",
    price: "$149.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1520975937033-6a6d3a5a3f66?w=500&h=500&fit=crop", // shorts folded
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop", // cotton texture
    ],
    brand: "Adidas",
    category: "casual",
    onSale: false,
    newArrival: true
  },
  {
    id: 8,
    name: "Faded Skinny Jeans",
    slug: "faded-skinny-jeans",
    price: "$69.99",
    originalPrice: "$89.99",
    discount: 22,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=500&fit=crop", // jeans stack
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=500&h=500&fit=crop", // denim close-up
    ],
    brand: "Levi's",
    category: "casual",
    onSale: true,
    newArrival: false
  },

  // Sport Wear
  {
    id: 9,
    name: "Performance Running Shirt",
    slug: "performance-running-shirt",
    price: "$59.99",
    originalPrice: "$79.99",
    discount: 25,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?w=500&h=500&fit=crop", // running shirt action
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&h=500&fit=crop", // moisture-wicking fabric
    ],
    brand: "Under Armour",
    category: "sport",
    onSale: true,
    newArrival: false
  },
  {
    id: 10,
    name: "Athletic Shorts",
    slug: "athletic-shorts",
    price: "$49.99",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=500&fit=crop", // athletic shorts close-up
      "https://images.unsplash.com/photo-1519311965067-36d3e5f2a9a5?w=500&h=500&fit=crop", // gym shorts rack
    ],
    brand: "Puma",
    category: "sport",
    onSale: false,
    newArrival: true
  },
  {
    id: 11,
    name: "Sports Jacket",
    slug: "sports-jacket",
    price: "$89.99",
    originalPrice: "$129.99",
    discount: 31,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1542060747-1d9b7a3a9b2d?w=500&h=500&fit=crop", // track jacket
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop", // zip detail
    ],
    brand: "Reebok",
    category: "sport",
    onSale: true,
    newArrival: false
  },
  {
    id: 12,
    name: "Training Pants",
    slug: "training-pants",
    price: "$69.99",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1582562124811-c09040d33b2b?w=500&h=500&fit=crop", // joggers training
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", // gym pants close
    ],
    brand: "New Balance",
    category: "sport",
    onSale: false,
    newArrival: true
  },

  // Gym Wear
  {
    id: 13,
    name: "Gym Tank Top",
    slug: "gym-tank-top",
    price: "$39.99",
    originalPrice: "$59.99",
    discount: 33,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1521417531039-2f3d03bf77d2?w=500&h=500&fit=crop", // tank at gym
      "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?w=500&h=500&fit=crop", // tank top close
    ],
    brand: "Gymshark",
    category: "gym",
    onSale: true,
    newArrival: false
  },
  {
    id: 14,
    name: "Workout Leggings",
    slug: "workout-leggings",
    price: "$79.99",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1521417531039-2f3d03bf77d2?w=500&h=500&fit=crop", // leggings at gym
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", // fabric close-up
    ],
    brand: "Lululemon",
    category: "gym",
    onSale: false,
    newArrival: true
  },
  {
    id: 15,
    name: "Fitness Hoodie",
    slug: "fitness-hoodie",
    price: "$89.99",
    originalPrice: "$119.99",
    discount: 25,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=500&h=500&fit=crop", // hoodie detail
      "https://images.unsplash.com/photo-1542060747-1d9b7a3a9b2d?w=500&h=500&fit=crop", // sport hoodie
    ],
    brand: "Athleta",
    category: "gym",
    onSale: true,
    newArrival: false
  },
  {
    id: 16,
    name: "Gym Shorts",
    slug: "gym-shorts",
    price: "$54.99",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=500&fit=crop", // gym shorts close-up
      "https://images.unsplash.com/photo-1519311965067-36d3e5f2a9a5?w=500&h=500&fit=crop", // rack of shorts
    ],
    brand: "Alo Yoga",
    category: "gym",
    onSale: false,
    newArrival: true
  }
];

// Category-based product filters
export const getProductsByCategory = (category) => {
  return allProducts.filter(product => product.category === category);
};

export const getOnSaleProducts = () => {
  return allProducts.filter(product => product.onSale);
};

export const getNewArrivals = () => {
  return allProducts.filter(product => product.newArrival);
};

export const getProductsByBrand = (brand) => {
  return allProducts.filter(product => product.brand.toLowerCase() === brand.toLowerCase());
};

// Get unique brands
export const getAllBrands = () => {
  const brands = [...new Set(allProducts.map(product => product.brand))];
  return brands;
};

// Get products for specific sections
export const getTopSellingProducts = () => {
  // Return products with highest ratings
  return allProducts
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);
};

export const getNewArrivalProducts = () => {
  // Return newest products (first 4)
  return allProducts
    .filter(product => product.newArrival)
    .slice(0, 4);
};

// Category data for navigation
export const categories = [
  {
    id: "formal",
    name: "Formal",
    description: "Business and professional attire",
    productCount: getProductsByCategory("formal").length
  },
  {
    id: "casual",
    name: "Casual",
    description: "Everyday comfortable clothing",
    productCount: getProductsByCategory("casual").length
  },
  {
    id: "sport",
    name: "Sport",
    description: "Athletic and outdoor wear",
    productCount: getProductsByCategory("sport").length
  },
  {
    id: "gym",
    name: "Gym",
    description: "Fitness and workout clothing",
    productCount: getProductsByCategory("gym").length
  }
];

// Brand data
export const brands = [
  {
    name: "Calvin Klein",
    logo: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("Calvin Klein").length
  },
  {
    name: "Tommy Hilfiger",
    logo: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("Tommy Hilfiger").length
  },
  {
    name: "Nike",
    logo: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("Nike").length
  },
  {
    name: "Adidas",
    logo: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("Adidas").length
  },
  {
    name: "Zara",
    logo: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("Zara").length
  },
  {
    name: "H&M",
    logo: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=100&h=100&fit=crop",
    productCount: getProductsByBrand("H&M").length
  }
];

// Add utility function at the end
export const getProductBySlug = (slug) => {
  return allProducts.find(product => product.slug === slug);
}; 