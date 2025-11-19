import { useEffect, useState } from "react";
import axios from "axios";
import { FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Research = () => {
  const [publications, setPublications] = useState([]);
  const [filteredPublications, setFilteredPublications] = useState([]);
  const [selectedTag, setSelectedTag] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublications();
  }, []);

  const fetchPublications = async () => {
    try {
      const response = await axios.get(`${API}/publications`);
      setPublications(response.data);
      setFilteredPublications(response.data);
    } catch (error) {
      console.error("Error fetching publications:", error);
    } finally {
      setLoading(false);
    }
  };

  const allTags = ["All", ...new Set(publications.flatMap(p => p.tags))];

  const handleTagFilter = (tag) => {
    setSelectedTag(tag);
    if (tag === "All") {
      setFilteredPublications(publications);
    } else {
      setFilteredPublications(publications.filter(p => p.tags.includes(tag)));
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="research-title">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Research & Publications
            </span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore our latest contributions to medical physics research
          </p>
        </div>

        {/* Filter Tags */}
        <div className="mb-12 flex flex-wrap gap-3 justify-center" data-testid="filter-tags">
          {allTags.map((tag) => (
            <button
              key={tag}
              data-testid={`filter-tag-${tag}`}
              onClick={() => handleTagFilter(tag)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedTag === tag
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white neon-glow"
                  : "glass-effect hover:bg-white/10"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Publications Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPublications.map((pub) => (
              <div
                key={pub.id}
                data-testid={`publication-card-${pub.id}`}
                className="glass-effect rounded-2xl overflow-hidden smooth-transition hover:neon-glow group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={pub.thumbnail}
                    alt={pub.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {pub.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2" data-testid="publication-title">
                    {pub.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 mb-3">
                    {pub.authors.join(", ")}
                  </p>
                  
                  <p className="text-sm text-purple-400 mb-4">
                    {pub.journal} • {pub.year}
                  </p>
                  
                  <p className="text-gray-300 text-sm mb-6 line-clamp-3">
                    {pub.abstract}
                  </p>
                  
                  <Button
                    data-testid={`view-publication-${pub.id}`}
                    variant="outline"
                    className="w-full border-purple-500/50 hover:bg-purple-500/10 group"
                    onClick={() => window.open(pub.pdf_url, "_blank")}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    View Publication
                    <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPublications.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-400">No publications found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Research;