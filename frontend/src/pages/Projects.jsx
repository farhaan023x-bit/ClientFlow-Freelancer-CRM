import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2, Calendar, User } from "lucide-react";
import Layout from "../components/Layout";
import { getAllProject, deleteProject } from "../services/projectService";

function getStatusBadge(status) {
  if (status === "Completed") return "bg-[#25d572] text-[#252122]";
  if (status === "In Progress") return "bg-[#91ceef] text-[#252122]";
  return "bg-[#f2e144] text-[#252122]";
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getAllProject();
        console.log("All Projects:", data);
        setProjects(data.projects || []);
      } catch (error) {
        console.log("Error fetching projects:", error);
        setError("Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <Layout>
        <div className="card-jw bg-[#fafafa] p-8 font-display-jw text-2xl">
          Loading Projects...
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

  const filteredProjects = projects
    .filter((project) => {
      const matchesStatus = filter === "All" || project.status === filter;
      const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase());
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      const dateA = a.deadline ? new Date(a.deadline) : new Date(0);
      const dateB = b.deadline ? new Date(b.deadline) : new Date(0);
      return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this project?");
    if (!confirmDelete) return;

    try {
      await deleteProject(id);
      setProjects((prevProjects) => prevProjects.filter((project) => project._id !== id));
      alert("Project deleted successfully!");
    } catch (error) {
      console.log("Error deleting project:", error);
      alert(error.response?.data?.message || "Failed to delete project.");
    }
  };

  const filterButtons = [
    { value: "All", label: "All", activeClass: "bg-[#252122] text-[#fafafa]" },
    { value: "Pending", label: "Pending", activeClass: "bg-[#f2e144] text-[#252122]" },
    { value: "In Progress", label: "In Progress", activeClass: "bg-[#91ceef] text-[#252122]" },
    { value: "Completed", label: "Completed", activeClass: "bg-[#25d572] text-[#252122]" },
  ];

  return (
    <Layout>
      <div className="space-y-7">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 reveal-jw">
          <div>
            <span className="sticker-jw bg-[#f380e7] -rotate-2 mb-3">
              Project Pipeline
            </span>
            <h1 className="font-display-jw text-4xl sm:text-5xl">All Projects</h1>
          </div>

          <Link to="/createProject" className="btn-jw px-5 py-3">
            <Plus size={17} />
            Create Project
          </Link>
        </div>

        {/* Search, Sort & Filter Pills */}
        <div className="card-jw bg-[#f2e9e2] p-5 space-y-4 reveal-jw delay-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#827e7f]"
              />
              <input
                type="text"
                placeholder="Search projects by title..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-jw pl-11"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="input-jw"
            >
              <option value="asc">Earliest Deadline</option>
              <option value="desc">Latest Deadline</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {filterButtons.map((btn) => (
              <button
                key={btn.value}
                type="button"
                onClick={() => setFilter(btn.value)}
                className={`px-4 py-1.5 rounded-full border-2 border-[#252122] font-ui-jw text-xs font-bold uppercase tracking-tight transition-all cursor-pointer ${
                  filter === btn.value
                    ? `${btn.activeClass} shadow-[3px_3px_0_#252122]`
                    : "bg-[#fafafa] text-[#252122] hover:bg-[#d7cdc5]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        {filteredProjects.length === 0 ? (
          <div className="card-jw bg-[#fafafa] p-10 text-center">
            <h2 className="font-display-jw text-3xl mb-2">No Projects Found</h2>
            <p className="text-sm font-medium text-[#827e7f]">
              Try changing your status filter or create a new project.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredProjects.map((project) => (
              <div
                key={project._id}
                className="card-jw card-jw-hover bg-[#fafafa] p-6 flex flex-col justify-between gap-4 reveal-jw"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="font-display-jw text-2xl text-[#252122]">
                      {project.title}
                    </h3>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full border-2 border-[#252122] text-xs font-bold uppercase ${getStatusBadge(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {project.description && (
                    <p className="text-sm font-medium text-[#252122]/80 mb-4 line-clamp-3">
                      {project.description}
                    </p>
                  )}

                  <div className="space-y-1.5 text-xs font-semibold text-[#252122]/80">
                    <p className="flex items-center gap-2">
                      <Calendar size={14} />
                      Deadline:{" "}
                      {project.deadline
                        ? new Date(project.deadline).toLocaleDateString()
                        : "No deadline"}
                    </p>
                    <p className="flex items-center gap-2">
                      <User size={14} />
                      Client: {project.client?.name || "No Client assigned"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-3 border-t-2 border-[#252122]/10">
                  <Link
                    to={`/updateProject/${project._id}`}
                    className="btn-jw-light px-4 py-2 flex-1"
                  >
                    <Pencil size={14} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(project._id)}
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

export default Projects;
