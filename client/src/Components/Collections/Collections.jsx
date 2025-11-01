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
import indoor from "../../assets/images/indoor.jpg";
import outdoor from "../../assets/images/outdoor.jpg";

function Collections() {
  const data = [
    {
      title: "Indoor Plants",
      description: "Perfect for your home or office spaces",
      img: indoor,
      action: "Shop Now",
    },
    {
      title: "Outdoor Plants",
      description: "Add greenery to your garden and balcony",
      img: outdoor,
      action: "Explore",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((item, index) => (
        <Card
          key={index}
          className="overflow-hidden transition-shadow duration-300 hover:shadow-lg"
        >
          <CardHeader className="p-0">
            <img
              src={item.img}
              alt={item.title}
              className="object-cover w-full h-48"
            />
          </CardHeader>
          <CardContent className="p-4">
            <CardTitle className="text-lg font-semibold text-lime-700">
              {item.title}
            </CardTitle>
            <CardDescription className="text-gray-500">
              {item.description}
            </CardDescription>
          </CardContent>
          <CardFooter className="p-4">
            <Button className="w-full bg-lime-600 hover:bg-lime-700">
              {item.action}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

export default Collections;
