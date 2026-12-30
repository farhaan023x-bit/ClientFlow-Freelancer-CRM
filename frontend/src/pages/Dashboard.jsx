import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FolderKanban,
  Clock,
  Loader,
  CheckCircle2,
  CalendarClock,
  ArrowRight,
  Plus,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import Layout from "../components/Layout";
import { getDashboardStats, getUpcomingDeadlines } from "../services/dashboardService";
import { getRecentProject } from "../services/projectService";

function getStatusBadge(status) {
  if (status === "Completed") return "bg-[#25d572] text-[#252122]";
  if (status === "In Progress") return "bg-[#91ceef] text-[#252122]";
  return "bg-[#f2e144] text-[#252122]";
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [projects, setProjects] = useState([]);
  const [deadlines, setDeadlines] = useState([]);
  const [loadingProjects, setLoadingprojects] = useState(true);
  const [loadingDeadlines, setLoadingdeadlines] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        console.log("dashboard API Response:", data);
        setStats(data.stats);
      } catch (error) {
        console.log("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  useEffect(() => {
    const fetchRecentProject = async () => {
      try {
        const data = await getRecentProject();
        console.log("Recent Projects:", data);
        setProjects(data.projects || []);
      } catch (error) {
        console.log("Error Fetching Recent Projects:", error);
      } finally {
        setLoadingprojects(false);
      }
    };

    fetchRecentProject();
  }, []);

  useEffect(() => {
    const upComingDeadlines = async () => {
      try {
        const data = await getUpcomingDeadlines();
        console.log("Upcoming Deadlines:", data);
        setDeadlines(data.projects || []);
      } catch (error) {
        console.log("Error fetching upcoming deadlines:", error);
      } finally {
        setLoadingdeadlines(false);
      }
    };

    upComingDeadlines();
  }, []);

  const chartData = stats
    ? [
        { name: "Pending", count: stats.pending, color: "#f2e144" },
        { name: "In Progress", count: stats.inProgress, color: "#91ceef" },
        { name: "Completed", count: stats.completed, color: "#25d572" },
      ]
    : [];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 reveal-jw">
          <div>
            <span className="sticker-jw bg-[#91ceef] -rotate-2 mb-3">
              Live Overview
            </span>
            <h1 className="font-display-jw text-4xl sm:text-5xl text-[#252122]">
              Dashboard
            </h1>
          </div>

          <Link to="/createProject" className="btn-jw px-5 py-3">
            <Plus size={17} />
            New Project
          </Link>
        </div>

        {/* 4 Stat Cards */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="card-jw card-jw-hover bg-[#252122] text-[#fafafa] p-5 reveal-jw">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#b9b9b7]">
                  Total Projects
                </span>
                <div className="w-9 h-9 rounded-full bg-[#f2e144] text-[#252122] border-2 border-[#252122] flex items-center justify-center">
                  <FolderKanban size={18} />
                </div>
              </div>
              <p className="font-display-jw text-5xl">{stats.totalProjects}</p>
            </div>

            <div className="card-jw card-jw-hover bg-[#f2e144] text-[#252122] p-5 reveal-jw delay-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Pending
                </span>
                <div className="w-9 h-9 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center">
                  <Clock size={18} />
                </div>
              </div>
              <p className="font-display-jw text-5xl">{stats.pending}</p>
            </div>

            <div className="card-jw card-jw-hover bg-[#91ceef] text-[#252122] p-5 reveal-jw delay-2">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  In Progress
                </span>
                <div className="w-9 h-9 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center">
                  <Loader size={18} />
                </div>
              </div>
              <p className="font-display-jw text-5xl">{stats.inProgress}</p>
            </div>

            <div className="card-jw card-jw-hover bg-[#25d572] text-[#252122] p-5 reveal-jw delay-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Completed
                </span>
                <div className="w-9 h-9 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center">
                  <CheckCircle2 size={18} />
                </div>
              </div>
              <p className="font-display-jw text-5xl">{stats.completed}</p>
            </div>
          </div>
        )}

        {/* Dark Analytics Card (inspired by Ask Jamie dark card) */}
        {stats && (
          <div className="bg-[#252122] text-[#fafafa] rounded-[24px] border-2 border-[#252122] shadow-[6px_6px_0_#252122] p-6 sm:p-8 relative reveal-jw delay-2">
            <span className="sticker-jw bg-[#f2e144] rotate-3 absolute -top-3 right-6 text-xs">
              Status Breakdown
            </span>
            <h2 className="font-display-jw text-3xl text-[#fafafa] mb-1">
              Project Workload
            </h2>
            <p className="text-sm text-[#b9b9b7] mb-6">
              Live count of projects across each stage.
            </p>
            <div className="bg-[#2b2728] rounded-2xl border border-[#fafafa]/10 p-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#fafafa" tick={{ fill: "#fafafa", fontSize: 12 }} />
                  <YAxis allowDecimals={false} stroke="#b9b9b7" tick={{ fill: "#b9b9b7", fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#252122",
                      border: "2px solid #f2e144",
                      borderRadius: "12px",
                      color: "#fafafa",
                    }}
                  />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                    {chartData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Recent Projects & Upcoming Deadlines */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Recent Projects */}
          <div className="card-jw bg-[#fafafa] p-6 reveal-jw delay-2">
            <div className="flex items-center justify-between mb-5 pb-3 border-b-2 border-[#252122]/15">
              <h2 className="font-display-jw text-3xl">Recent Projects</h2>
              <Link to="/projects" className="btn-jw-light px-4 py-1.5 text-xs">
                View All
                <ArrowRight size={14} />
              </Link>
            </div>

            {loadingProjects ? (
              <p className="text-sm text-[#827e7f] font-medium">Loading Projects...</p>
            ) : projects.length === 0 ? (
              <p className="text-sm text-[#827e7f] font-medium">No Recent projects found.</p>
            ) : (
              <div className="space-y-3">
                {projects.map((project) => (
                  <div
                    key={project._id}
                    className="p-4 rounded-2xl bg-[#f4f0ec] border-2 border-[#252122] flex flex-wrap items-start justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-base text-[#252122]">{project.title}</h3>
                      {project.description && (
                        <p className="text-xs text-[#827e7f] mt-0.5 line-clamp-2">
                          {project.description}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-3 text-xs font-medium text-[#252122]/80 mt-2">
                        <span>Client: {project.client?.name || "No client assigned"}</span>
                        <span>
                          Due:{" "}
                          {project.deadline
                            ? new Date(project.deadline).toLocaleDateString()
                            : "No deadline"}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full border-2 border-[#252122] text-xs font-bold uppercase ${getStatusBadge(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Upcoming Deadlines */}
          <div className="card-jw bg-[#f2e9e2] p-6 reveal-jw delay-3">
            <div className="flex items-center justify-between mb-5 pb-3 border-b-2 border-[#252122]/15">
              <div className="flex items-center gap-2">
                <CalendarClock size={22} />
                <h2 className="font-display-jw text-3xl">Upcoming Deadlines</h2>
              </div>
              <span className="sticker-jw bg-[#fc5702] text-[#fafafa] rotate-2 text-xs">
                Next 7 Days
              </span>
            </div>

            {loadingDeadlines ? (
              <p className="text-sm text-[#827e7f] font-medium">Loading Deadlines...</p>
            ) : deadlines.length === 0 ? (
              <p className="text-sm text-[#827e7f] font-medium">No Upcoming Deadlines</p>
            ) : (
              <div className="space-y-3">
                {deadlines.map((deadline) => (
                  <div
                    key={deadline._id}
                    className="p-4 rounded-2xl bg-[#fafafa] border-2 border-[#252122] flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <h3 className="font-bold text-base text-[#252122]">{deadline.title}</h3>
                      <p className="text-xs font-medium text-[#827e7f] mt-1">
                        Client: {deadline.client?.name || "No client assigned"}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#fc5702] text-[#fafafa] border-2 border-[#252122] text-xs font-bold">
                        {new Date(deadline.deadline).toLocaleDateString()}
                      </span>
                      <p className="text-[11px] font-semibold uppercase mt-1 text-[#252122]/75">
                        {deadline.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
