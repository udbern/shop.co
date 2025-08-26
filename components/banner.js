import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

export default function Banner() {
  return (
    <section className="bg-black rounded-[20px] md:rounded-[30px] max-w-6xl mx-2 md:mx-auto my-16 relative -mb-20 z-40">
      <div className="px-10 py-10">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <h2 className="uppercase text-2xl md:text-4xl font-bold font-integral text-white text-left">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>

          <div className="flex flex-col gap-4 w-full max-w-md">
            <input
              type="email"
              placeholder="Enter your email address"
              className="px-4 py-2 rounded-full border-2 bg-white border-gray-200 focus:border-black focus:outline-none font-satoshi text-black placeholder-black/60 capitalize"
            />
            <Button className="bg-white text-black hover:bg-gray-300 font-satoshi font-medium px-8 py-4 rounded-full text-lg flex items-center gap-2 whitespace-nowrap capitalize">
              Subscribe to newsletter
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
