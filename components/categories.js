import { Button } from "./ui/button";
import image11 from "../assets/images/image 11.jpg";
import image13 from "../assets/images/image 13.jpg";
import image12 from "../assets/images/image 12.png";
import image14 from "../assets/images/image 14.jpg";
import Image from "next/image";

// Category data with imported images
const categories = [
  {
    id: 1,
    name: "Casual",
    itemCount: "150+ Items",
    image: image11,
    description: "Comfortable everyday wear",
  },
  {
    id: 2,
    name: "Party",
    itemCount: "80+ Items",
    image: image13,
    description: "Stylish party outfits",
  },
  {
    id: 3,
    name: "Formal",
    itemCount: "120+ Items",
    image: image12,
    description: "Professional attire",
  },
  {
    id: 4,
    name: "Gym",
    itemCount: "100+ Items",
    image: image14,
    description: "Active & athletic wear",
  },
];

// Category Card with img element
function CategoryCard({ category }) {
  return (
    <div className="group h-full w-full rounded-[20px] overflow-hidden relative cursor-pointer transition-all duration-300 hover:shadow-lg">
      {/* Image */}
      <Image
        src={category.image}
        alt={category.name}
        height={1000}
        width={1000}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className=" bg-[#FFFFFF] transition-all shadow-none duration-300" />

      {/* Text content */}
      <div className="absolute top-4 left-4 font-satoshi text-[#000000] font-bold  text-2xl md:text-4xl  z-10">
        <h3 className="text-xl font-bold mb-1">{category.name}</h3>
      </div>
    </div>
  );
}

// Main component
export default function Categories() {
  return (
    <section className="py-16 bg-[#F0F0F0] max-w-6xl mx-auto rounded-[30px]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#000000]">
            BROWSE BY DRESS STYLE
          </h2>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 md:h-[600px]">
          {/* Casual */}
          <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-1 h-[190px] md:h-full w-full">
            <CategoryCard category={categories[0]} />
          </div>

          {/* Party */}
          <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 h-[190px] md:h-full w-full">
            <CategoryCard category={categories[1]} />
          </div>

          {/* Formal */}
          <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-2 h-[190px] md:h-full w-full">
            <CategoryCard category={categories[2]} />
          </div>

          {/* Gym */}
          <div className="row-span-1 col-span-1 md:row-span-1 md:col-span-1 h-[190px] md:h-full w-full">
            <CategoryCard category={categories[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
