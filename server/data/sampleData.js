// data/sampleData.js

const sampleProducts = [
  // Electronics
  {
    name: "iPhone 14 Pro",
    description: "Latest iPhone with advanced camera system and A16 Bionic chip",
    price: 99999,
    originalPrice: 109999,
    category: "Electronics",
    subCategory: "Mobiles",
    brand: "Apple",
    images: [
      "https://via.placeholder.com/400x400?text=iPhone+14+Pro+1",
      "https://via.placeholder.com/400x400?text=iPhone+14+Pro+2",
      "https://via.placeholder.com/400x400?text=iPhone+14+Pro+3"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=iPhone+14+Pro",
    stock: 25,
    rating: 4.8,
    specifications: {
      "Storage": "128GB",
      "Color": "Space Black",
      "Screen": "6.1 inch",
      "Battery": "3200mAh"
    },
    tags: ["smartphone", "apple", "5g", "camera"],
    isFeatured: true,
    discount: 9
  },
  {
    name: "Samsung Galaxy S23",
    description: "Premium Android smartphone with exceptional performance",
    price: 79999,
    originalPrice: 89999,
    category: "Electronics",
    subCategory: "Mobiles",
    brand: "Samsung",
    images: [
      "https://via.placeholder.com/400x400?text=Galaxy+S23+1",
      "https://via.placeholder.com/400x400?text=Galaxy+S23+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Galaxy+S23",
    stock: 30,
    rating: 4.6,
    specifications: {
      "Storage": "256GB",
      "Color": "Phantom Black",
      "Screen": "6.1 inch",
      "Battery": "3900mAh"
    },
    tags: ["smartphone", "samsung", "5g", "android"],
    isFeatured: true,
    discount: 11
  },
  {
    name: "MacBook Air M2",
    description: "Ultra-thin laptop with Apple M2 chip for incredible performance",
    price: 114999,
    originalPrice: 119999,
    category: "Electronics",
    subCategory: "Computers",
    brand: "Apple",
    images: [
      "https://via.placeholder.com/400x400?text=MacBook+Air+1",
      "https://via.placeholder.com/400x400?text=MacBook+Air+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=MacBook+Air",
    stock: 15,
    rating: 4.9,
    specifications: {
      "Processor": "Apple M2",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Display": "13.6 inch Retina"
    },
    tags: ["laptop", "apple", "macbook", "m2"],
    isFeatured: true,
    discount: 4
  },

  // Men's Fashion
  {
    name: "Men's Formal Shirt",
    description: "Classic white formal shirt perfect for office wear",
    price: 899,
    originalPrice: 1299,
    category: "Men",
    subCategory: "Clothing",
    brand: "Van Heusen",
    images: [
      "https://via.placeholder.com/400x400?text=Formal+Shirt+1",
      "https://via.placeholder.com/400x400?text=Formal+Shirt+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Formal+Shirt",
    stock: 50,
    rating: 4.3,
    specifications: {
      "Material": "Cotton",
      "Fit": "Regular",
      "Collar": "Classic",
      "Care": "Machine Wash"
    },
    tags: ["formal", "shirt", "office", "cotton"],
    discount: 31
  },
  {
    name: "Men's Denim Jeans",
    description: "Comfortable blue denim jeans for casual wear",
    price: 1199,
    originalPrice: 1499,
    category: "Men",
    subCategory: "Clothing",
    brand: "Levi's",
    images: [
      "https://via.placeholder.com/400x400?text=Denim+Jeans+1",
      "https://via.placeholder.com/400x400?text=Denim+Jeans+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Denim+Jeans",
    stock: 75,
    rating: 4.5,
    specifications: {
      "Material": "Denim",
      "Fit": "Slim",
      "Waist": "32 inch",
      "Length": "32 inch"
    },
    tags: ["jeans", "denim", "casual", "levis"],
    discount: 20
  },

  // Women's Fashion
  {
    name: "Women's Kurti",
    description: "Elegant printed kurti perfect for ethnic occasions",
    price: 799,
    originalPrice: 999,
    category: "Women",
    subCategory: "Clothing",
    brand: "Biba",
    images: [
      "https://via.placeholder.com/400x400?text=Kurti+1",
      "https://via.placeholder.com/400x400?text=Kurti+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Kurti",
    stock: 40,
    rating: 4.4,
    specifications: {
      "Material": "Cotton",
      "Length": "Knee Length",
      "Sleeve": "Full Sleeve",
      "Care": "Hand Wash"
    },
    tags: ["kurti", "ethnic", "cotton", "biba"],
    discount: 20
  },

  // Kids
  {
    name: "Kids T-Shirt",
    description: "Comfortable cotton t-shirt for kids",
    price: 299,
    originalPrice: 399,
    category: "Kids",
    subCategory: "Clothing",
    brand: "Puma",
    images: [
      "https://via.placeholder.com/400x400?text=Kids+T-Shirt+1"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Kids+T-Shirt",
    stock: 100,
    rating: 4.2,
    specifications: {
      "Material": "Cotton",
      "Age": "5-7 years",
      "Care": "Machine Wash"
    },
    tags: ["kids", "tshirt", "cotton", "puma"],
    discount: 25
  },

  // Home & Kitchen
  {
    name: "Mixer Grinder",
    description: "Powerful mixer grinder for all your kitchen needs",
    price: 2999,
    originalPrice: 3999,
    category: "HomeKitchen",
    subCategory: "Appliances",
    brand: "Bajaj",
    images: [
      "https://via.placeholder.com/400x400?text=Mixer+Grinder+1",
      "https://via.placeholder.com/400x400?text=Mixer+Grinder+2"
    ],
    mainImage: "https://via.placeholder.com/400x400?text=Mixer+Grinder",
    stock: 20,
    rating: 4.6,
    specifications: {
      "Power": "500W",
      "Jars": "3 Jars",
      "Warranty": "2 Years",
      "Color": "White"
    },
    tags: ["mixer", "grinder", "kitchen", "bajaj"],
    discount: 25
  }
];

const sampleCategories = [
  {
    name: "Electronics",
    slug: "electronics",
    description: "Latest gadgets and electronic devices",
    image: "https://via.placeholder.com/300x200?text=Electronics",
    sortOrder: 1
  },
  {
    name: "Men",
    slug: "men",
    description: "Fashion and accessories for men",
    image: "https://via.placeholder.com/300x200?text=Men",
    sortOrder: 2
  },
  {
    name: "Women",
    slug: "women",
    description: "Fashion and accessories for women",
    image: "https://via.placeholder.com/300x200?text=Women",
    sortOrder: 3
  },
  {
    name: "Kids",
    slug: "kids",
    description: "Clothing and toys for children",
    image: "https://via.placeholder.com/300x200?text=Kids",
    sortOrder: 4
  },
  {
    name: "Home & Kitchen",
    slug: "homekitchen",
    description: "Home appliances and kitchen essentials",
    image: "https://via.placeholder.com/300x200?text=Home+Kitchen",
    sortOrder: 5
  }
];

module.exports = { sampleProducts, sampleCategories }; 