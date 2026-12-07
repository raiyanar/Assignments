import Header from "../components/Header";
import Hero from "../components/Hero";
import LatestBlogs from "../components/LatestBlogs";
import Subscription from "../components/Subscription";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <Hero />
      <LatestBlogs />
      <Subscription />
      <Footer />
    </div>
  );
}
