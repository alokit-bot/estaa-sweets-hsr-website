import "@/App.css";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Specialties } from "@/components/Specialties";
import { WhyEstaa } from "@/components/WhyEstaa";
import { BulkOrders } from "@/components/BulkOrders";
import { Outlets } from "@/components/Outlets";
import { Reviews } from "@/components/Reviews";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="App overflow-x-hidden" data-testid="app-root">
      <Navbar />
      <Hero />
      <About />
      <Specialties />
      <WhyEstaa />
      <BulkOrders />
      <Outlets />
      <Reviews />
      <Visit />
      <Footer />
    </div>
  );
}

export default App;
