import { useState } from "react";
import { ShoppingCart, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  { id: 1, name: "Herbal Shampoo", category: "Haircare", price: "$12", img: "https://via.placeholder.com/200" },
  { id: 2, name: "Aloe Face Wash", category: "Skincare", price: "$8", img: "https://via.placeholder.com/200" },
  { id: 3, name: "Organic Soap", category: "Soaps", price: "$5", img: "https://via.placeholder.com/200" },
  { id: 4, name: "Glow Scrub", category: "Scrubs", price: "$10", img: "https://via.placeholder.com/200" },
  { id: 5, name: "Makeup Kit", category: "Makeup", price: "$35", img: "https://via.placeholder.com/200" },
  { id: 6, name: "Silky Conditioner", category: "Haircare", price: "$15", img: "https://via.placeholder.com/200" },
];

const categories = ["All", "Haircare", "Skincare", "Makeup", "Scrubs", "Soaps"];

export default function CosmeticsStore() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter(p =>
    (selectedCategory === "All" || p.category === selectedCategory) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-pink-600">BeautyMart</h1>
        <div className="flex gap-4 items-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-xl px-3 py-1"
          />
          <Search className="text-gray-500" />
          <User className="text-gray-700" />
          <ShoppingCart className="text-gray-700" />
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-pink-100 p-10 text-center">
        <h2 className="text-3xl font-bold mb-3">Glow Naturally ✨</h2>
        <p className="text-gray-600 mb-4">Discover the best skincare, haircare & beauty essentials</p>
        <Button className="bg-pink-600 text-white px-6 py-2 rounded-xl">Shop Now</Button>
      </section>

      {/* Category Filter */}
      <div className="flex justify-center gap-4 p-6 flex-wrap">
        {categories.map(cat => (
          <Button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`${selectedCategory === cat ? "bg-pink-600 text-white" : "bg-white text-pink-600 border"} rounded-xl px-4 py-2`}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Products */}
      <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-8">
        {filteredProducts.map(product => (
          <Card key={product.id} className="shadow-md hover:shadow-xl transition rounded-2xl">
            <img src={product.img} alt={product.name} className="w-full h-48 object-cover rounded-t-2xl" />
            <CardContent className="p-4 text-center">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-sm text-gray-500">{product.category}</p>
              <p className="text-pink-600 font-bold">{product.price}</p>
              <Button className="mt-2 w-full bg-pink-600 text-white rounded-xl">Add to Cart</Button>
            </CardContent>
          </Card>
        ))}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-6 mt-10">
        <p>&copy; 2025 BeautyMart. All rights reserved.</p>
      </footer>
    </div>
  );
}
