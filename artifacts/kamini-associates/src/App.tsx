import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SplashScreen from "@/components/SplashScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Plans from "@/components/Plans";
import About from "@/components/About";
import Feedback from "@/components/Feedback";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const queryClient = new QueryClient();

function App() {
  const [splashDone, setSplashDone] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* Always render the main site so images pre-load during splash */}
        <div className={splashDone ? "block" : "invisible"}>
          <Navbar />
          <Hero />
          <Gallery />
          <Plans />
          <About />
          <Feedback />
          <Contact />
          <Footer />
        </div>

        {!splashDone && (
          <SplashScreen onComplete={() => setSplashDone(true)} />
        )}

        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
