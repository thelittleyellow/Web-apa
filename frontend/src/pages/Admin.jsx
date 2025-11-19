import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { format } from "date-fns";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Admin = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/admin/contacts`);
      setContacts(response.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Failed to fetch contact submissions");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/admin/contacts/${id}`);
      toast.success("Contact submission deleted");
      fetchContacts();
    } catch (error) {
      console.error("Error deleting contact:", error);
      toast.error("Failed to delete contact submission");
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2" data-testid="admin-title">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Admin Dashboard
              </span>
            </h1>
            <p className="text-gray-300">Manage contact form submissions</p>
          </div>
          <Button
            data-testid="refresh-btn"
            onClick={fetchContacts}
            variant="outline"
            className="border-purple-500/50 hover:bg-purple-500/10"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="glass-effect rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-2">Total Submissions</p>
            <p className="text-3xl font-bold" data-testid="total-submissions">{contacts.length}</p>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-2">This Week</p>
            <p className="text-3xl font-bold">
              {contacts.filter(c => {
                const date = new Date(c.timestamp);
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return date >= weekAgo;
              }).length}
            </p>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <p className="text-gray-400 text-sm mb-2">Today</p>
            <p className="text-3xl font-bold">
              {contacts.filter(c => {
                const date = new Date(c.timestamp);
                const today = new Date();
                return date.toDateString() === today.toDateString();
              }).length}
            </p>
          </div>
        </div>

        {/* Contact List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : contacts.length === 0 ? (
          <div className="glass-effect rounded-2xl p-12 text-center">
            <p className="text-gray-400">No contact submissions yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {contacts.map((contact) => (
              <div
                key={contact.id}
                data-testid={`contact-card-${contact.id}`}
                className="glass-effect rounded-xl p-6 smooth-transition hover:neon-glow"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <h3 className="font-semibold text-lg" data-testid="contact-name">
                        {contact.name}
                      </h3>
                      <span className="text-sm text-purple-400" data-testid="contact-email">
                        {contact.email}
                      </span>
                      <span className="text-sm text-gray-400">
                        {format(new Date(contact.timestamp), "PPpp")}
                      </span>
                    </div>
                    <p className="text-gray-300" data-testid="contact-message">
                      {contact.message}
                    </p>
                  </div>
                  <Button
                    data-testid={`delete-contact-${contact.id}`}
                    onClick={() => handleDelete(contact.id)}
                    variant="outline"
                    size="sm"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10 flex-shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;