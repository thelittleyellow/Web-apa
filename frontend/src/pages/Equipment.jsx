import { useEffect, useState } from "react";
import axios from "axios";
import { ChevronRight, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Equipment = () => {
  const [equipment, setEquipment] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async () => {
    try {
      const response = await axios.get(`${API}/equipment`);
      setEquipment(response.data);
      if (response.data.length > 0) {
        setSelectedEquipment(response.data[0]);
      }
    } catch (error) {
      console.error("Error fetching equipment:", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [...new Set(equipment.map(e => e.category))];

  return (
    <div className="min-h-screen gradient-bg flex flex-col md:flex-row">
      {/* Sidebar List */}
      <aside className="w-full md:w-80 lg:w-96 glass-effect border-r border-purple-500/20">
        <div className="p-6 border-b border-purple-500/20">
          <h1 className="text-2xl font-bold" data-testid="equipment-title">
            Equipment & Facilities
          </h1>
        </div>
        
        <ScrollArea className="h-[calc(100vh-88px)]">
          {loading ? (
            <div className="p-6 text-center">
              <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="p-4">
              {categories.map((category) => (
                <div key={category} className="mb-6">
                  <h3 className="text-sm font-semibold text-purple-400 mb-3 px-2">
                    {category}
                  </h3>
                  {equipment
                    .filter((e) => e.category === category)
                    .map((item) => (
                      <button
                        key={item.id}
                        data-testid={`equipment-item-${item.name}`}
                        onClick={() => setSelectedEquipment(item)}
                        className={`w-full text-left p-4 rounded-xl mb-2 transition-all ${
                          selectedEquipment?.id === item.id
                            ? "bg-purple-600/20 border border-purple-500/50"
                            : "bg-white/5 hover:bg-white/10 border border-transparent"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{item.name}</span>
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              selectedEquipment?.id === item.id ? "rotate-90" : ""
                            }`}
                          />
                        </div>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </aside>

      {/* Detail Panel */}
      <main className="flex-1 p-6 md:p-12">
        {selectedEquipment ? (
          <div className="max-w-4xl mx-auto fade-in-up" data-testid="equipment-detail">
            <div className="glass-effect rounded-2xl overflow-hidden">
              <div className="aspect-video overflow-hidden">
                <img
                  src={selectedEquipment.image_url}
                  alt={selectedEquipment.name}
                  className="w-full h-full object-cover"
                  data-testid="equipment-image"
                />
              </div>
              
              <div className="p-8 md:p-12">
                <div className="inline-block px-3 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-sm text-purple-400 mb-4">
                  {selectedEquipment.category}
                </div>
                
                <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="equipment-name">
                  {selectedEquipment.name}
                </h2>
                
                <p className="text-lg text-gray-300 mb-8 leading-relaxed" data-testid="equipment-description">
                  {selectedEquipment.description}
                </p>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-purple-400" />
                    Technical Specifications
                  </h3>
                  <div className="grid gap-3">
                    {selectedEquipment.specifications.map((spec, index) => (
                      <div
                        key={index}
                        data-testid={`specification-${index}`}
                        className="flex items-start gap-3 p-4 rounded-lg bg-white/5"
                      >
                        <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                        <span className="text-gray-300">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button
                  data-testid="view-details-btn"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-xl"
                >
                  Request Access
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-400">Select equipment to view details</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Equipment;