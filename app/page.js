import Banner from "@/components/banner";
import Categories from "@/components/categories";
import Hero from "@/components/hero"
import Names from "@/components/name"
import NewArrival from "@/components/newArrival";
import Reviews from "@/components/reviews";
import TopSelling from "@/components/topSelling";



export default function Home() {
  return (
    <div className="   ">
      <Hero/>
      <Names/>
      <NewArrival/>
      <TopSelling/>
      <Categories/>
      <Reviews/>
      <Banner/>
    </div>
  );
}
