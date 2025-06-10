import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Star } from "lucide-react";

// Customer review data
const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    review:
      "Absolutely love the quality of clothes from Shop.co! The casual collection is perfect for everyday wear. Fast delivery and excellent customer service.",
    avatar: "👩‍💼",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    review:
      "The formal wear collection exceeded my expectations. Perfect fit and premium quality fabric. Will definitely shop here again for my business attire.",
    avatar: "👨‍💼",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    rating: 5,
    review:
      "Found the most stunning party dress! The design is unique and the fit is perfect. Received so many compliments at the event. Highly recommended!",
    avatar: "👩‍🎨",
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 5,
    review:
      "The gym wear is incredibly comfortable and durable. Perfect for my daily workouts. The moisture-wicking fabric keeps me dry and comfortable.",
    avatar: "🏃‍♂️",
  },
  {
    id: 5,
    name: "Lisa Park",
    rating: 5,
    review:
      "Amazing selection of styles and sizes. The customer service team helped me find the perfect outfit for a special occasion. Truly exceptional experience!",
    avatar: "👩‍🎤",
  },
];

// Star rating component
function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(7)].map((_, index) => (
        <Star
          key={index}
          className={`w-5 h-5 ${
            index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );
}

// Review card component
function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-[20px] p-8  border border-gray-100 h-full">
      <div className="flex items-start gap-4 mb-6">
        <div className="text-4xl">{review.avatar}</div>
        <div className="flex-1">
          <h3 className="font-bold text-[16px] md:text-xl font-satoshi  leading-relaxed text-gray-900 mb-1">
            {review.name}
          </h3>
          <StarRating rating={review.rating} />
        </div>
      </div>
      <p className="text-[#00000099] font-satoshi font-normal md:text-[16px] leading-relaxed text-[14px]">"{review.review}"</p>
    </div>
  );
}

export default function Reviews() {
  return (
    <section className=" relative pt-5  ">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-integral text-[#000000]">
            OUR HAPPY CUSTOMERS
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative  ">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full "
          >
            <CarouselContent className="-ml-2 md:-ml-4 p-5 ">
              {reviews.map((review) => (
                <CarouselItem
                  key={review.id}
                  className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3 shadow-none"
                >
                  <ReviewCard review={review} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -top-18 right-10  flex items-center   ">
              <CarouselPrevious className="  text-black  shadow-none border-none text-2xl" />
              <CarouselNext className=" text-black border-none  shadow-none  text-2xl " />
            </div>
          </Carousel>
        </div>

       
      </div>
    </section>
  );
}
