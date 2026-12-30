import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout from "../components/Layout";
import { getAllClients, updateClient } from "../services/clientService";

function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await getAllClients();
        const clients = Array.isArray(response) ? response : response.clients;
        const client = clients.find((item) => item._id === id);

        if (client) {
          setFormData({
            name: client.name || "",
            email: client.email || "",
            phone: client.phone || "",
            company: client.company || "",
          });
        } else {
          setError("Client not found");
        }
      } catch (error) {
        console.log(error);
        setError("Client not found!");
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateClient(id, formData);
      alert("Client updated successfully");
      navigate("/clients");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to update client");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="card-jw bg-[#fafafa] p-8 font-display-jw text-2xl">
          Loading client...
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="card-jw bg-[#f380e7]/30 p-6 font-semibold">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-xl space-y-5 reveal-jw">
        <Link to="/clients" className="btn-jw-light px-4 py-2">
          <ArrowLeft size={15} />
          Back to Clients
        </Link>

        <div className="card-jw bg-[#fafafa] p-7 sm:p-9">
          <span className="sticker-jw bg-[#f2e144] -rotate-2 mb-3">
            Update Record
          </span>
          <h1 className="font-display-jw text-4xl mb-6">Edit Client</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">Name</label>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-jw"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">Email</label>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input-jw"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">Phone</label>
              <input
                type="text"
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="input-jw"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">Company</label>
              <input
                type="text"
                placeholder="Company"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="input-jw"
              />
            </div>

            <button type="submit" className="btn-jw w-full py-3.5 mt-2">
              Update Client
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditClient;
