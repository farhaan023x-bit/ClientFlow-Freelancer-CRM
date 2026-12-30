import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout from "../components/Layout";
import { getSingleProject, updateProject } from "../services/projectService";

function EditProject() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    deadline: "",
    client: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getSingleProject(id);
        const project = data.project;

        setFormData({
          title: project.title,
          description: project.description || "",
          status: project.status,
          deadline: project.deadline ? project.deadline.split("T")[0] : "",
          client: project.client?._id || project.client,
        });
      } catch (error) {
        console.log("Error fetching Project:", error);
        setError("Failed to fetch project.");
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await updateProject(id, formData);
      console.log("Project Updated:", data);
      alert("Project updated successfully!");
      navigate("/projects");
    } catch (error) {
      console.log("Error updating projects:", error);
      alert(error.response?.data?.message || "Failed to update project.");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="card-jw bg-[#fafafa] p-8 font-display-jw text-2xl">
          Loading project...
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
      <div className="max-w-2xl space-y-5 reveal-jw">
        <Link to="/projects" className="btn-jw-light px-4 py-2">
          <ArrowLeft size={15} />
          Back to Projects
        </Link>

        <div className="card-jw bg-[#fafafa] p-7 sm:p-9">
          <span className="sticker-jw bg-[#f2e144] -rotate-2 mb-3">
            Update Scope
          </span>
          <h1 className="font-display-jw text-4xl mb-6">Edit Project</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">
                Project Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input-jw"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase mb-1.5">
                Description
              </label>
              <textarea
                rows={4}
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

            <button type="submit" className="btn-jw w-full py-3.5 mt-2">
              Update Project
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default EditProject;
