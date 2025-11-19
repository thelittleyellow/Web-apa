import { useEffect, useState } from "react";
import axios from "axios";
import { Mail } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const About = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await axios.get(`${API}/staff`);
      setStaff(response.data);
    } catch (error) {
      console.error("Error fetching staff:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="about-title">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Laboratory Profile
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Excellence in Medical Physics Research and Education
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="glass-effect rounded-2xl p-8" data-testid="mission-section">
            <h2 className="text-2xl font-bold mb-4 text-purple-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To advance the field of medical physics through cutting-edge research, 
              innovative technology development, and comprehensive education. We strive 
              to improve patient care by ensuring the highest standards of radiation 
              safety and treatment efficacy.
            </p>
          </div>

          <div className="glass-effect rounded-2xl p-8" data-testid="vision-section">
            <h2 className="text-2xl font-bold mb-4 text-pink-400">Our Vision</h2>
            <p className="text-gray-300 leading-relaxed">
              To be a leading center of excellence in Southeast Asia for medical physics 
              research and clinical applications, fostering collaboration between 
              physicists, clinicians, and engineers to pioneer new frontiers in 
              radiation oncology and medical imaging.
            </p>
          </div>
        </div>

        {/* Research Areas */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-8 text-center" data-testid="research-areas-title">
            Areas of Study
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Radiation Dosimetry",
              "Medical Imaging Physics",
              "Radiation Safety",
              "Treatment Planning",
              "Quality Assurance",
              "Monte Carlo Simulations",
              "Image-Guided Therapy",
              "Radiobiology"
            ].map((area, index) => (
              <div
                key={index}
                data-testid={`research-area-${index}`}
                className="glass-effect rounded-xl p-6 text-center smooth-transition hover:neon-glow"
              >
                <p className="font-medium">{area}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Staff Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center" data-testid="staff-title">
            Our Team
          </h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <ScrollArea className="w-full">
              <div className="flex gap-6 pb-4">
                {staff.map((member) => (
                  <div
                    key={member.id}
                    data-testid={`staff-card-${member.name}`}
                    className="flex-shrink-0 w-80 glass-effect rounded-2xl overflow-hidden smooth-transition hover:neon-glow"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={member.image_url}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                      <p className="text-purple-400 text-sm mb-4">{member.position}</p>
                      <p className="text-gray-300 text-sm mb-4 line-clamp-3">{member.bio}</p>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        {member.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;