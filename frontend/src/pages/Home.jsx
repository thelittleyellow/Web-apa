import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Microscope, Radiation, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-8">
        <div className="max-w-6xl mx-auto text-center z-10">
          <div className="mb-8 fade-in-up" style={{ animationDelay: "0.1s" }}>
            <div className="inline-block px-4 py-2 rounded-full glass-effect border border-purple-500/30 mb-6">
              <span className="text-purple-400 text-sm font-medium">Universitas Hasanuddin</span>
            </div>
          </div>
          
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 fade-in-up" 
            style={{ animationDelay: "0.2s" }}
            data-testid="hero-title"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Medical Physics
            </span>
            <br />
            <span className="text-white">Laboratory</span>
          </h1>
          
          <p 
            className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto fade-in-up" 
            style={{ animationDelay: "0.3s" }}
            data-testid="hero-description"
          >
            Advancing healthcare through innovative research in radiation dosimetry, 
            medical imaging physics, and radiation safety. Pioneering the future of 
            precision medicine.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up" 
            style={{ animationDelay: "0.4s" }}
          >
            <Button
              data-testid="explore-lab-btn"
              onClick={() => navigate("/about")}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl smooth-transition"
            >
              Explore Lab
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              data-testid="view-equipment-btn"
              onClick={() => navigate("/equipment")}
              size="lg"
              variant="outline"
              className="border-2 border-purple-500/50 bg-transparent hover:bg-purple-500/10 text-white px-8 py-6 text-lg rounded-xl smooth-transition"
            >
              View Equipment
            </Button>
            <Button
              data-testid="research-btn"
              onClick={() => navigate("/research")}
              size="lg"
              variant="outline"
              className="border-2 border-purple-500/50 bg-transparent hover:bg-purple-500/10 text-white px-8 py-6 text-lg rounded-xl smooth-transition"
            >
              Research
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16" data-testid="features-title">
            Our Expertise
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect rounded-2xl p-8 smooth-transition hover:neon-glow" data-testid="feature-dosimetry">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6">
                <Radiation className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Radiation Dosimetry</h3>
              <p className="text-gray-300">
                Advanced measurement and calculation of radiation dose delivery for optimal 
                treatment planning and patient safety.
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-8 smooth-transition hover:neon-glow" data-testid="feature-imaging">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6">
                <Brain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Medical Imaging Physics</h3>
              <p className="text-gray-300">
                Research in CT, MRI, and multi-modality imaging for enhanced diagnostic 
                accuracy and treatment guidance.
              </p>
            </div>

            <div className="glass-effect rounded-2xl p-8 smooth-transition hover:neon-glow" data-testid="feature-simulations">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center mb-6">
                <Microscope className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Monte Carlo Simulations</h3>
              <p className="text-gray-300">
                Computational modeling of radiation transport for treatment optimization 
                and equipment commissioning.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;