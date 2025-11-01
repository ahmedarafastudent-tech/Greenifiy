import React, { useState } from "react";
import { Leaf, SlidersHorizontal, ArrowDownWideNarrow } from "lucide-react";
import { Button } from "../../Components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "../../Components/ui/card";

const productsData = [
  {
    id: 1,
    name: "Lemon Bonsai",
    img: "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?auto=format&fit=crop&w=500&q=60",
    price: 99,
    category: "Indoor",
  },
  {
    id: 2,
    name: "Fiddle Leaf Fig",
    img: "https://images.unsplash.com/photo-1614594975521-3c5a3e30a7dc?auto=format&fit=crop&w=500&q=60",
    price: 120,
    category: "Indoor",
  },
  {
    id: 3,
    name: "Cactus Mix",
    img: "https://images.unsplash.com/photo-1617196031678-f3b6f8f6d6ed?auto=format&fit=crop&w=500&q=60",
    price: 45,
    category: "Outdoor",
  },
  {
    id: 4,
    name: "Lavender Pot",
    img: "https://images.unsplash.com/photo-1603126857599-b44d73e3b7b7?auto=format&fit=crop&w=500&q=60",
    price: 75,
    category: "Outdoor",
  },
  {
    id: 5,
    name: "Snake Plant",
    img: "https://images.unsplash.com/photo-1598899134739-24c46f58b8b2?auto=format&fit=crop&w=500&q=60",
    price: 55,
    category: "Indoor",
  },
  {
    id: 6,
    name: "Succulent Trio",
    img: "https://images.unsplash.com/photo-1616628188462-58b67d304ad0?auto=format&fit=crop&w=500&q=60",
    price: 35,
    category: "Outdoor",
  },
];

export default function Outdoor() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(150);
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredProducts = productsData
    .filter(
      (p) =>
        (selectedCategory === "All" || p.category === selectedCategory) &&
        p.price <= maxPrice
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

  return (
    <section className="px-6 py-12 bg-lightText">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-2 text-3xl font-bold text-primary">
          Explore Our Green Collection
        </h2>
        <p className="mb-8 text-secondary">
          Choose from a variety of indoor and outdoor plants to bring life and
          freshness to your space.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 mb-8 bg-white shadow-sm rounded-2xl">
          <div className="flex items-center gap-3">
            <Leaf className="text-primary" />
            <select
              className="px-3 py-2 text-gray-700 border border-gray-300 rounded-lg"
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
            >
              <option value="All">All Categories</option>
              <option value="Indoor">Indoor</option>
              <option value="Outdoor">Outdoor</option>
            </select>
          </div>

          <div className="flex items-center gap-3">
            <SlidersHorizontal className="text-primary" />
            <input
              type="range"
              min="0"
              max="150"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-40 accent-[oklch(45.3%_0.124_130.933)]"
            />
            <span className="text-secondary">Up to ${maxPrice}</span>
          </div>

          <div className="flex items-center gap-3">
            <ArrowDownWideNarrow className="text-primary" />
            <select
              className="px-3 py-2 text-gray-700 border border-gray-300 rounded-lg"
              onChange={(e) => setSortOrder(e.target.value)}
              value={sortOrder}
            >
              <option value="asc">Price: Low → High</option>
              <option value="desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden transition-shadow duration-300 bg-white hover:shadow-lg rounded-2xl"
            >
              <CardHeader className="p-0">
                <img
                  src={product.img}
                  alt={product.name}
                  className="object-cover w-full h-56"
                />
              </CardHeader>

              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-primary">
                  {product.name}
                </CardTitle>
                <p className="mt-1 text-gray-600">{product.category}</p>
                <p className="mt-2 font-bold text-lightGreen">
                  ${product.price}
                </p>
              </CardContent>

              <CardFooter className="p-4">
                <Button className="w-full bg-[oklch(45.3%_0.124_130.933)] hover:bg-[oklch(45.3%_0.124_130.933/0.8)] text-white">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
