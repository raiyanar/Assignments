import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
        <p className="text-gray-600 text-lg leading-relaxed mb-4">Welcome to Blog Vista, your go-to platform for reading and sharing amazing stories.</p>
        <p className="text-gray-600 text-lg leading-relaxed">
          We are passionate about creating a space where voices are heard and ideas spread. Our mission is to connect people through the power of storytelling. If you have a story to tell or a story
          to read, you are in the right place. Thank you for being a part of our community, and we hope you enjoy your time here at Blog Vista!
        </p>
      </main>
      <Footer />
    </div>
  );
}
