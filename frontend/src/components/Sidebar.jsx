import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Users, FlaskConical, BookOpen, Mail, Shield } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("/");

  useEffect(() => {
    setActiveSection(location.pathname);
  }, [location]);

  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/about", icon: Users, label: "About" },
    { path: "/equipment", icon: FlaskConical, label: "Equipment" },
    { path: "/research", icon: BookOpen, label: "Research" },
    { path: "/contact", icon: Mail, label: "Contact" },
    { path: "/admin", icon: Shield, label: "Admin" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 flex-col items-center py-8 glass-effect border-r border-purple-500/20 z-50">
        <div className="mb-12">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center font-bold text-lg">
            MP
          </div>
        </div>
        
        <nav className="flex-1 flex flex-col gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`nav-${item.label.toLowerCase()}`}
                className={`relative group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? "bg-purple-600 neon-glow"
                      : "bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 glass-effect border-t border-purple-500/20 z-50">
        <div className="flex justify-around items-center h-16 px-4">
          {navItems.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                data-testid={`nav-mobile-${item.label.toLowerCase()}`}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive ? "text-purple-500" : "text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Sidebar;