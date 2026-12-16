import Banner from "@/components/Home/Banner";
import FeaturedMenuItems from "@/components/Home/FeaturedMenuItems";
import HowItWorks from "@/components/Home/HowItWorks";
import PizzaLoversTips from "@/components/Home/PizzaLoversTips";
import WhyChooseUs from "@/components/Home/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <Banner />
      <FeaturedMenuItems />
      <WhyChooseUs />
      <HowItWorks />
      <PizzaLoversTips />
    </div>
  );
}
