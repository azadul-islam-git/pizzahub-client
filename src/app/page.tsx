import Banner from "@/components/Home/Banner";
import HowItWorks from "@/components/Home/HowItWorks";
import PizzaLoversTips from "@/components/Home/PizzaLoversTips";
import WhyChooseUs from "@/components/Home/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <Banner />
      <WhyChooseUs />
      <HowItWorks />
      <PizzaLoversTips />
    </div>
  );
}
