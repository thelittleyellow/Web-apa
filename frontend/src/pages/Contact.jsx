import { useEffect, useState } from "react";
import axios from "axios";
import { MapPin, Phone, Mail as MailIcon, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await axios.get(`${API}/schedule`);
      setSchedule(response.data);
    } catch (error) {
      console.error("Error fetching schedule:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="contact-title">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Have questions? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="glass-effect rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} data-testid="contact-form">
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  data-testid="contact-name-input"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/5 border-purple-500/30 focus:border-purple-500"
                  placeholder="Your name"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  data-testid="contact-email-input"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/5 border-purple-500/30 focus:border-purple-500"
                  placeholder="your.email@example.com"
                />
              </div>
              
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  data-testid="contact-message-input"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-white/5 border-purple-500/30 focus:border-purple-500 min-h-32"
                  placeholder="Your message..."
                />
              </div>
              
              <Button
                data-testid="contact-submit-btn"
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 rounded-xl"
              >
                {loading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Address</h3>
                  <p className="text-gray-300 text-sm">
                    Medical Physics Laboratory<br />
                    Faculty of Mathematics and Natural Sciences<br />
                    Universitas Hasanuddin<br />
                    Makassar, South Sulawesi 90245, Indonesia
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-gray-300 text-sm">+62 411 586 200</p>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <MailIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Email</h3>
                  <p className="text-gray-300 text-sm">medphys.lab@unhas.ac.id</p>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Hours</h3>
                  <p className="text-gray-300 text-sm">
                    Monday - Friday: 08:00 - 17:00<br />
                    Saturday: 08:00 - 12:00<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lab Schedule */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center" data-testid="schedule-title">
            Lab Usage Schedule
          </h2>
          <div className="glass-effect rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full" data-testid="schedule-table">
                <thead>
                  <tr className="border-b border-purple-500/20">
                    <th className="text-left p-4 font-semibold">Day</th>
                    <th className="text-left p-4 font-semibold">Time</th>
                    <th className="text-left p-4 font-semibold">Activity</th>
                    <th className="text-left p-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((day) =>
                    day.time_slots.map((slot, index) => (
                      <tr
                        key={`${day.day}-${index}`}
                        className="border-b border-purple-500/10 hover:bg-white/5 transition-colors"
                      >
                        {index === 0 && (
                          <td
                            className="p-4 font-medium"
                            rowSpan={day.time_slots.length}
                          >
                            {day.day}
                          </td>
                        )}
                        <td className="p-4 text-gray-300">{slot.time}</td>
                        <td className="p-4 text-gray-300">{slot.activity}</td>
                        <td className="p-4">
                          <span
                            className={`px-3 py-1 rounded-full text-xs ${
                              slot.status === "available"
                                ? "bg-green-600/20 text-green-400 border border-green-500/30"
                                : "bg-red-600/20 text-red-400 border border-red-500/30"
                            }`}
                          >
                            {slot.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Map */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center" data-testid="map-title">
            Location
          </h2>
          <div className="glass-effect rounded-2xl overflow-hidden" data-testid="map-container">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=119.48941230773927%2C-5.142129063656682%2C119.49940681457521%2C-5.1361291136156495&layer=mapnik&marker=-5.139129088636166%2C119.49440956115723"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Universitas Hasanuddin Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;