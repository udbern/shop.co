import { useState } from "react";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "./ui/collapsible";
import { Slider } from "./ui/slider";
import { ChevronDown, Check } from "lucide-react";

const typeOptions = [
  {
    label: "T-shirt",
    sub: ["Graphic", "Plain", "Polo"]
  },
  {
    label: "Short",
    sub: ["Denim", "Chino"]
  },
  { label: "Hoodie" },
  { label: "Jeans" },
  { label: "Shirt" }
];
const colors = ["#000000", "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FFA500", "#800080", "#FFC0CB"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const dressStyles = [
  { label: "Casual", sub: ["Smart Casual", "Relaxed", "Streetwear"] },
  { label: "Formal", sub: ["Business", "Black Tie", "Wedding"] },
  { label: "Gym", sub: ["Activewear", "Yoga", "Running"] },
  { label: "Party", sub: ["Cocktail", "Festive", "Night Out"] }
];

export default function FilterSidebar({ filters, setFilters }) {
  const [price, setPrice] = useState(filters.price || [0, 500]);
  const [openType, setOpenType] = useState({});
  const [openDress, setOpenDress] = useState({});

  // Handlers
  const handleTypeChange = (type) => setFilters((prev) => ({ ...prev, type }));
  const handleSubTypeChange = (subtype) => setFilters((prev) => ({ ...prev, subtype }));
  const handleColorChange = (color) => setFilters((prev) => ({ ...prev, color }));
  const handleSizeChange = (size) => setFilters((prev) => ({ ...prev, size }));
  const handleDressStyleChange = (style) => setFilters((prev) => ({ ...prev, dressStyle: style }));
  const handleDressSubChange = (sub) => setFilters((prev) => ({ ...prev, dressSub: sub }));
  const handlePriceChange = (val) => {
    setPrice(val);
    setFilters((prev) => ({ ...prev, price: val }));
  };

  return (
    <aside className="w-full border mt-10 md:mt-0  border-gray-200  rounded-xl overflow-hidden md:w-64 mb-8 md:mb-0">
      <div className="rounded-lg p-2 sticky font-satoshi top-8">
        {/* Type Dropdown */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center capitalize  font-bold justify-between w-full  mb-2 px-2 py-2">
            filters <ChevronDown className="w-4 h-4" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1 mb-4">
              {typeOptions.map((type) => (
                <li key={type.label}>
                  {type.sub ? (
                    <Collapsible
                      open={!!openType[type.label]}
                      onOpenChange={(open) => setOpenType((prev) => ({ ...prev, [type.label]: open }))}
                    >
                      <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-0.5">
                        <span>{type.label}</span>
                        <ChevronDown className="w-4 h-4" />
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <ul className="pl-4 flex flex-col gap-1">
                          {type.sub.map((sub) => (
                            <li key={sub}>
                              <button
                                className={`w-full flex items-center justify-between px-2 py-0.5`}
                                onClick={() => handleSubTypeChange(sub)}
                              >
                                <span>{sub}</span>
                                {filters.subtype === sub && <Check className="w-4 h-4" />}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <button
                      className={`w-full flex items-center justify-between px-2 py-0.5`}
                      onClick={() => handleTypeChange(type.label)}
                    >
                      <span>{type.label}</span>
                      {filters.type === type.label && <Check className="w-4 h-4" />}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
        <div className="h-px bg-gray-200 my-3" />
        {/* Price Slider */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center justify-between w-full font-semibold mb-2 px-2 py-0.5">
            Price <ChevronDown className="w-4 h-4" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="mb-4 px-2">
              <Slider
                min={0}
                max={500}
                value={price}
                onValueChange={handlePriceChange}
                className="my-2 h-6"
                trackClassName="bg-gray-200 h-1.5 rounded-full"
                rangeClassName="bg-gradient-to-r from-black via-gray-800 to-gray-500 h-2 rounded-full"
                thumbClassName="bg-white border-2 border-black shadow w-5 h-5 rounded-full focus:outline-none focus:ring-2 focus:ring-black"
              />
              <div className="flex justify-between text-xs">
                <span>${price[0]}</span>
                <span>${price[1]}</span>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <div className="h-px bg-gray-200 my-3" />
        {/* Colors */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center justify-between w-full font-semibold mb-2 px-2 py-2">
            Colors <ChevronDown className="w-4 h-4" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="flex flex-wrap gap-2 mb-4 px-2">
              {colors.map((color) => (
                <button
                  key={color}
                  className={`w-7 h-7 rounded-full flex items-center justify-center`}
                  style={{ backgroundColor: color, border: filters.color === color ? '2px solid #000' : '2px solid #e5e7eb' }}
                  onClick={() => handleColorChange(color)}
                >
                  {filters.color === color && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
        <div className="h-px bg-gray-200 my-3" />
        {/* Size */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center justify-between w-full font-bold mb-2 px-2 py-2">
            Size <ChevronDown className="w-4 h-4" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-wrap gap-2 mb-4 px-2">
              {sizes.map((size) => (
                <li key={size}>
                  <button
                    className={`px-5 bg-gray-100 py-1 border font-normal text-[14px] leading-normal cursor-pointer border-gray-200 rounded-xl  ${filters.size === size ? "font-bold underline" : ""}`}
                    onClick={() => handleSizeChange(size)}
                  >
                    {size}
                  </button>
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
        <div className="h-px bg-gray-200 my-3" />
        {/* Dress Style Dropdown */}
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="flex items-center justify-between w-full font-semibold mb-2 px-2 py-2">
            Dress Style <ChevronDown className="w-4 h-4" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="flex flex-col gap-1 mb-4">
              {dressStyles.map((style) => (
                <li key={style.label}>
                  {style.sub ? (
                    <Collapsible
                      open={!!openDress[style.label]}
                      onOpenChange={(open) => setOpenDress((prev) => ({ ...prev, [style.label]: open }))}
                    >
                      <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-2">
                        <span>{style.label}</span>
                        <ChevronDown className="w-4 h-4" />
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <ul className="pl-4 flex flex-col gap-1">
                          {style.sub.map((sub) => (
                            <li key={sub}>
                              <button
                                className={`w-full flex items-center justify-between px-2 py-2`}
                                onClick={() => handleDressSubChange(sub)}
                              >
                                <span>{sub}</span>
                                {filters.dressSub === sub && <Check className="w-4 h-4" />}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <button
                      className={`w-full flex items-center justify-between px-2 py-2`}
                      onClick={() => handleDressStyleChange(style.label)}
                    >
                      <span>{style.label}</span>
                      {filters.dressStyle === style.label && <Check className="w-4 h-4" />}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </aside>
  );
} 