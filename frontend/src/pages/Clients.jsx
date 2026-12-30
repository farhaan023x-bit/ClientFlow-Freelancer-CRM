import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, X, Mail, Phone, Building2, Pencil, Trash2 } from "lucide-react";
import Layout from "../components/Layout";
import { createClient, getAllClients, deleteClient } from "../services/clientService";

function Clients() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [clientData, setClientData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const fetchClients = async () => {
    try {
      const data = await getAllClients();
      console.log("Client Fetched successfully:", data);
      setClients(data.clients || []);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch Clients");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await createClient(clientData);
      console.log("Client Created:", data);
      alert("Client created successfully!");

      setClientData({
        name: "",
        email: "",
        phone: "",
        company: "",
      });

      setShowForm(false);
      fetchClients();
    } catch (error) {
      console.log("Error creating client:", error);
      alert(error.response?.data?.message || "Failed to create client.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this client?");
    if (!confirmDelete) return;

    try {
      await deleteClient(id);
      setClients((prev) => prev.filter((client) => client._id !== id));
      alert("Client deleted successfully!");
    } catch (error) {
      console.log(error);
      setError("failed to delete client");
    }
  };

  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await getAllClients();
        console.log("Client Fetched successfully:", data);
        setClients(data.clients || []);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch Clients");
      } finally {
        setLoading(false);
      }
    };

    loadClients();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="card-jw bg-[#fafafa] p-8 font-display-jw text-2xl">
          Loading clients...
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
      <div className="space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 reveal-jw">
          <div>
            <span className="sticker-jw bg-[#25d572] -rotate-2 mb-3">
              CRM Directory
            </span>
            <h1 className="font-display-jw text-4xl sm:text-5xl">Client Management</h1>
            <p className="text-sm font-medium text-[#827e7f] mt-1">
              Manage all your clients in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm(!showForm)}
            className="btn-jw px-5 py-3"
          >
            {showForm ? <X size={17} /> : <Plus size={17} />}
            {showForm ? "Cancel" : "Add Client"}
          </button>
        </div>

        {/* Add Client Form Card */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="card-jw bg-[#fafafa] p-6 sm:p-8 space-y-4 reveal-jw"
          >
            <h2 className="font-display-jw text-2xl">New Client Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Client full name"
                  value={clientData.name}
                  onChange={(e) => setClientData({ ...clientData, name: e.target.value })}
                  className="input-jw"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="client@company.com"
                  value={clientData.email}
                  onChange={(e) => setClientData({ ...clientData, email: e.target.value })}
                  className="input-jw"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Phone
                </label>
                <input
                  type="text"
                  name="phone"
                  placeholder="+91 98765 43210"
                  value={clientData.phone}
                  onChange={(e) => setClientData({ ...clientData, phone: e.target.value })}
                  className="input-jw"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  placeholder="Studio / Company"
                  value={clientData.company}
                  onChange={(e) => setClientData({ ...clientData, company: e.target.value })}
                  className="input-jw"
                />
              </div>
            </div>

            <button type="submit" className="btn-jw px-6 py-3">
              Save Client
            </button>
          </form>
        )}

        {/* Clients List */}
        {clients.length === 0 ? (
          <div className="card-jw bg-[#f2e9e2] p-10 text-center">
            <h2 className="font-display-jw text-3xl mb-2">No Clients Yet</h2>
            <p className="text-sm font-medium text-[#827e7f] mb-5">
              Click &ldquo;Add Client&rdquo; above to add your first client.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {clients.map((client) => (
              <div
                key={client._id}
                className="card-jw card-jw-hover bg-[#fafafa] p-6 flex flex-col justify-between gap-4 reveal-jw"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-display-jw text-2xl text-[#252122]">{client.name}</h3>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full border-2 border-[#252122] text-xs font-bold uppercase ${
                        client.status === "Active"
                          ? "bg-[#25d572]"
                          : client.status === "Inactive"
                            ? "bg-[#d7cdc5]"
                            : "bg-[#91ceef]"
                      }`}
                    >
                      {client.status || "Lead"}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm font-medium text-[#252122]/85">
                    <p className="flex items-center gap-2">
                      <Mail size={15} className="shrink-0" />
                      <span className="truncate">{client.email || "No email"}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone size={15} className="shrink-0" />
                      <span>{client.phone || "No phone"}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Building2 size={15} className="shrink-0" />
                      <span>{client.company || "Independent"}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t-2 border-[#252122]/10">
                  <Link
                    to={`/client/updateClient/${client._id}`}
                    className="btn-jw-light px-4 py-2 flex-1"
                  >
                    <Pencil size={14} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(client._id)}
                    className="btn-jw-danger px-4 py-2 flex-1"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}

export default Clients;
