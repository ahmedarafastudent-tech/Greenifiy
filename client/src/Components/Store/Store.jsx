import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";

const products = [
  {
    name: "Lemon Bonsai",
    img: "/images/lemon-bonsai.jpg", // مثال - حطي الصورة الحقيقية هنا
    oldPrice: 120,
    price: 99,
    sale: true,
  },
  {
    name: "Rubber Indoor Plant",
    img: "/images/rubber-plant.jpg",
    price: 45,
  },
  {
    name: "Boncellensis Succulent",
    img: "/images/succulent.jpg",
    price: 22,
  },
  {
    name: "Old Lady Cactus",
    img: "/images/cactus.jpg",
    price: 28,
  },
];

function Store() {
  return (
    <section className="px-6 py-12 bg-lightText">
      <div className="mx-auto max-w-7xl">
        {/* العنوان والوصف */}
        <h2 className="text-3xl font-bold text-center text-secondary">
          Explore Our Greenfiy Collection
        </h2>
        <p className="max-w-2xl mx-auto mt-3 text-center text-secondary/80">
          Discover our handpicked collection of plants and organic products —
          grown with love, care, and sustainability in mind. Perfect for your
          home, workspace, or gifting a touch of nature.
        </p>

        {/* الكروت */}
        <div className="grid grid-cols-1 gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
          {products.map((product, index) => (
            <Card
              key={index}
              className="flex flex-col justify-between overflow-hidden transition-all duration-300 bg-white hover:shadow-lg rounded-2xl"
            >
              <CardHeader className="h-48 p-0 overflow-hidden">
                <img
                  src={product.img || "/placeholder.jpg"}
                  alt={product.name}
                  className="object-cover w-full h-full"
                />
              </CardHeader>

              <CardContent className="flex flex-col justify-between flex-1 p-4">
                <div>
                  <CardTitle className="text-lg font-semibold text-secondary">
                    {product.name}
                  </CardTitle>
                  {product.sale && (
                    <p className="mt-1 text-sm font-semibold text-primary">
                      On Sale
                    </p>
                  )}
                </div>

                <div className="mt-3 text-secondary/80">
                  {product.oldPrice && (
                    <span className="mr-2 line-through">
                      ${product.oldPrice}
                    </span>
                  )}
                  <span className="font-bold text-secondary">
                    ${product.price}
                  </span>
                </div>
              </CardContent>

              <CardFooter className="p-4">
                <Button className="w-full font-medium text-white bg-primary hover:bg-lightGreen">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* زرار تحت الكروت */}
        <div className="mt-10 text-center">
          <Button className="px-6 py-2 text-white rounded-lg bg-secondary hover:bg-primary">
            View All Plants
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Store;
