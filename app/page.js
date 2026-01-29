import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import FlyingDrone from "../components/FlyingDrone";

export default function Home() {
  return (
    <main>
      <Navbar />
      <FlyingDrone />
      <Hero />
      <Products />
    </main>
  );
}
