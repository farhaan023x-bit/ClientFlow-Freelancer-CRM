import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Layout from "../components/Layout";
import { getAllClients } from "../services/clientService";
import { createProject } from "../services/projectService";

function CreateProject() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    deadline: "",
    client: "",
  });

  const [clients, setClients] = useState([]);
  const [loadingClients, setLoadingClients] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const data = await getAllClients();
        console.log("Clients:", data);
        setClients(data.clients || []);
      } catch (error) {
        console.log("Error fetching Clients", error);
      } finally {
        setLoadingClients(false);
      }
    };
    fetchClients();
  }, []);

  const validForm = () => {
    if (!formData.title.trim()) {
      setError("Project title is required.");
      return false;
    }
    if (!formData.description.trim()) {
      setError("Project description is required.");
      return false;
    }
    if (!formData.deadline) {
      setError("Please select a deadline.");
      return false;
    }
    if (!formData.client) {
      setError("Please select a client.");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isValid = validForm();
    if (!isValid) return;

    try {
      const data = await createProject(formData);
      console.log("Project Created:", data);
      alert("Project created successfully!");
      navigate("/projects");
    } catch (error) {
      console.log("Error creating projects:", error);
      alert(error.response?.data?.message || "Failed to create project.");
    }
  };

  return (
    <Layout>
      <div className="max-w-2xl space-y-5 reveal-jw">
        <Link to="/projects" className="btn-jw-light px-4 py-2">
          <ArrowLeft size={15} />
          Back to Projects
        </Link>

        <div className="card-jw bg-[#fafafa] p-7 sm:p-9">
          <span className="sticker-jw bg-[#91ceef] -rotate-2 mb-3">
            Kick Off Work
          </span>
          <h1 className="font-display-jw text-4xl mb-6">Create New Project</h1>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#f380e7]/25 border-2 border-[#252122] text-sm font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">
                Project Title
              </label>
              <input
                type="text"
                placeholder="Enter project title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-jw"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">
                Project Description
              </label>
              <textarea
                rows={4}
                placeholder="Enter Project Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input-jw"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="input-jw"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase mb-1.5">
                  Deadline
                </label>
                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="input-jw"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">
                Select Client
              </label>
              {loadingClients ? (
                <p className="text-sm text-[#827e7f]">Loading Clients...</p>
              ) : (
                <select
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  className="input-jw"
                >
                  <option value="">Select a client</option>
                  {clients.map((client) => (
                    <option key={client._id} value={client._id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <button type="submit" className="btn-jw w-full py-3.5 mt-2">
              Create Project
              <ArrowRight size={17} className="btn-arrow" />
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default CreateProject;
