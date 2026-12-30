import { useContext, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  PlusCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { AuthContext } from "../context/authContext";
import { logout } from "../services/authService";

function Layout({ children }) {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.log("Error logging out:", error);
    }
  };

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/clients", label: "Clients", icon: Users },
    { to: "/projects", label: "Projects", icon: FolderKanban },
    { to: "/createProject", label: "New Project", icon: PlusCircle },
  ];

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl font-ui-jw text-sm font-semibold uppercase tracking-tight transition-all duration-200 ${
      isActive
        ? "bg-[#f2e144] text-[#252122] border-2 border-[#252122] shadow-[3px_3px_0_#000]"
        : "text-[#fafafa] hover:bg-[#3a3637] hover:translate-x-1 border-2 border-transparent"
    }`;

  return (
    <div className="min-h-screen bg-[#f4f0ec] text-[#252122]">
      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#f4f0ec]/95 backdrop-blur border-b-2 border-[#252122] px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display-jw text-2xl tracking-wide text-[#252122]">
          ClientFlow
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-10 h-10 rounded-[10px] bg-[#f2e144] border-2 border-[#252122] shadow-[2px_3px_0_#252122] flex items-center justify-center"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#252122] text-[#fafafa] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <span className="font-display-jw text-3xl">ClientFlow</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 rounded-[10px] bg-[#f2e144] text-[#252122] border-2 border-[#252122] flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>
            <nav className="flex flex-col gap-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={linkClass}
                  >
                    <Icon size={18} />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-jw px-5 py-3 w-full"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}

      {/* Desktop Workspace Shell */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">
        <aside className="hidden lg:flex lg:w-68 shrink-0 flex-col justify-between bg-[#252122] text-[#fafafa] rounded-[24px] border-2 border-[#252122] shadow-[6px_6px_0_#252122] p-6 min-h-[calc(100vh-3rem)] sticky top-6 self-start">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Link to="/" className="font-display-jw text-3xl text-[#fafafa] hover:text-[#f2e144] transition-colors">
                ClientFlow
              </Link>
            </div>
            <span className="sticker-jw bg-[#91ceef] -rotate-2 text-xs mb-8">
              Workspace
            </span>

            <nav className="flex flex-col gap-2 mt-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink key={item.to} to={item.to} className={linkClass}>
                    <Icon size={18} />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#fafafa]/20 space-y-4">
            <div className="bg-[#2b2728] border border-[#fafafa]/15 rounded-2xl p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-[#b9b9b7] font-semibold">
                Signed in as
              </p>
              <p className="text-sm font-semibold text-[#fafafa] truncate mt-0.5">
                {user?.name || "User"}
              </p>
              <p className="text-xs text-[#b9b9b7] truncate">{user?.email}</p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="btn-jw w-full py-2.5 px-4"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}

export default Layout;
