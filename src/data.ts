export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  images: string[];
  category: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  stock: number;
  description: string;
  features: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "The Classic Black Thobe",
    price: 450,
    originalPrice: 550,
    rating: 4.9,
    reviews: 128,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1594938374182-f8148c4dae35?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Thobes",
    isBestSeller: true,
    stock: 3,
    description: "Experience the epitome of elegance with our Classic Black Thobe. Tailored to perfection using premium Japanese cotton blends, it offers unmatched comfort and a sharp silhouette for any formal or casual occasion.",
    features: ["Premium Japanese Cotton Blend", "Tailored Fit", "Hidden Button Placket", "Wrinkle-Resistant"]
  },
  {
    id: "2",
    name: "Signature Beige Linen Shirt",
    price: 280,
    rating: 4.7,
    reviews: 84,
    image: "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Casual Wear",
    isNew: true,
    stock: 12,
    description: "A versatile wardrobe staple. Our Signature Beige Linen Shirt is crafted from 100% breathable European linen, perfect for the warm GCC climate while maintaining a sophisticated look.",
    features: ["100% European Linen", "Breathable Fabric", "Relaxed Fit", "Mother of Pearl Buttons"]
  },
  {
    id: "3",
    name: "Royal Navy Two-Piece Suit",
    price: 1200,
    originalPrice: 1500,
    rating: 5.0,
    reviews: 42,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Formal Wear",
    isBestSeller: true,
    stock: 5,
    description: "Make a statement with the Royal Navy Two-Piece Suit. Designed for the modern gentleman, it features a slim-fit cut and is crafted from lightweight wool for year-round wear.",
    features: ["Lightweight Italian Wool", "Slim Fit", "Notch Lapel", "Half-Canvas Construction"]
  },
  {
    id: "4",
    name: "Essential White T-Shirt",
    price: 150,
    rating: 4.8,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Casual Wear",
    stock: 50,
    description: "The perfect white tee does exist. Made from heavyweight Pima cotton, it offers a structured drape that won't lose its shape after washing.",
    features: ["100% Pima Cotton", "Heavyweight (220gsm)", "Pre-shrunk", "Classic Crewneck"]
  },
  {
    id: "5",
    name: "Oud & Amber Perfume (100ml)",
    price: 350,
    rating: 4.9,
    reviews: 95,
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Accessories",
    isBestSeller: true,
    stock: 8,
    description: "A captivating blend of rich oud and warm amber. This signature fragrance is designed to leave a lasting impression, perfect for evening wear and special occasions.",
    features: ["Eau de Parfum", "Long-lasting (12+ hours)", "Notes of Oud, Amber, and Sandalwood", "Elegant Glass Bottle"]
  },
  {
    id: "6",
    name: "Minimalist Leather Wallet",
    price: 180,
    rating: 4.6,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Accessories",
    stock: 20,
    description: "Keep your essentials organized with our Minimalist Leather Wallet. Handcrafted from full-grain leather, it develops a beautiful patina over time.",
    features: ["Full-Grain Leather", "6 Card Slots", "RFID Protection", "Slim Profile"]
  },
  {
    id: "7",
    name: "Textured Grey Polo",
    price: 220,
    originalPrice: 260,
    rating: 4.5,
    reviews: 34,
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Casual Wear",
    stock: 15,
    description: "Elevate your casual look with the Textured Grey Polo. The unique knit pattern adds depth to your outfit while remaining incredibly soft and comfortable.",
    features: ["Cotton-Silk Blend", "Textured Knit", "Ribbed Collar and Cuffs", "Tailored Fit"]
  },
  {
    id: "8",
    name: "Premium White Thobe",
    price: 480,
    rating: 4.9,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1588099768531-a72d4a198538?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1588099768531-a72d4a198538?q=80&w=800&auto=format&fit=crop",
    ],
    category: "Thobes",
    isBestSeller: true,
    stock: 2,
    description: "The quintessential garment for the modern GCC man. Our Premium White Thobe features a crisp, clean look with subtle detailing for a refined appearance.",
    features: ["Premium Japanese Spun Polyester", "Stiff Collar", "Hidden Pockets", "Easy Iron"]
  }
];
