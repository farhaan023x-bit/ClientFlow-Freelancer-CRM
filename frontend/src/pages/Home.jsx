import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Users, FolderKanban, BarChart3 } from "lucide-react";
import { AuthContext } from "../context/authContext";

function Home() {
  const { user } = useContext(AuthContext);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const marqueeText =
    "CLIENT MANAGEMENT  •  PROJECT TRACKING  •  DEADLINE ALERTS  •  DASHBOARD ANALYTICS  •  ";

  return (
    <div className="min-h-screen bg-[#f4f0ec] text-[#252122] overflow-x-hidden">
      {/* Sticky Collapsing Header matching jamiewindell.com */}
      <header className="sticky top-0 z-50 bg-[#f4f0ec]/95 backdrop-blur-sm border-b border-[#d8cec6]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="font-display-jw text-3xl text-[#252122] tracking-wide">
            ClientFlow
          </Link>

          <nav
            className={`hidden md:flex items-center gap-8 text-sm font-medium uppercase transition-all duration-450 ${
              scrolled
                ? "opacity-0 pointer-events-none translate-x-24"
                : "opacity-100 translate-x-0"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            <Link to="/dashboard" className="hover:font-semibold transition-all">
              Dashboard
            </Link>
            <Link to="/clients" className="hover:font-semibold transition-all">
              Clients
            </Link>
            <Link to="/projects" className="hover:font-semibold transition-all">
              Projects
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {!user && (
              <Link to="/login" className="btn-jw-light px-4 py-2 hidden sm:inline-flex">
                Login
              </Link>
            )}
            <Link to={user ? "/dashboard" : "/register"} className="btn-jw px-5 py-2.5">
              {user ? "Open Dashboard" : "Get Started"}
              <ArrowRight size={16} className="btn-arrow" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12">
          <div className="max-w-4xl">
            <div className="mb-6 reveal-jw">
              <span className="sticker-jw bg-[#91ceef] float-jw">
                For Freelancers &amp; Studios
              </span>
            </div>

            <h1 className="font-display-jw text-[clamp(3.2rem,1.5rem+6.8vw,6.8rem)] text-[#252122] mb-6 reveal-jw delay-1">
              Clients, Projects &amp; Deadlines. All Handled.
            </h1>

            <p className="text-[clamp(1.05rem,0.95rem+0.4vw,1.3rem)] font-medium text-[#252122]/85 max-w-2xl leading-relaxed mb-9 reveal-jw delay-2">
              Stop digging through messy spreadsheets. ClientFlow gives you one fast workspace to
              organize client details, monitor project progress, and catch upcoming deadlines early.
            </p>

            <div className="flex flex-wrap items-center gap-4 reveal-jw delay-3">
              <Link to={user ? "/dashboard" : "/register"} className="btn-jw px-7 py-3.5 text-base">
                {user ? "Go to Dashboard" : "Create Free Account"}
                <ArrowRight size={18} className="btn-arrow" />
              </Link>
              <Link to="/createProject" className="btn-jw-light px-6 py-3.5">
                Create New Project
              </Link>
            </div>
          </div>

          {/* Large Spinning Orange Badge Motif */}
          <div className="hidden lg:flex shrink-0 items-center justify-center pr-4 xl:pr-8 reveal-jw delay-2">
            <div className="w-64 h-64 xl:w-76 xl:h-76 rounded-full bg-[#fc5702] border-2 border-[#252122] shadow-[6px_7px_0_#252122] flex items-center justify-center select-none relative">
              <div className="w-[86%] h-[86%] rounded-full border-2 border-dashed border-[#fafafa]/70 flex items-center justify-center spin-jw">
                <div className="text-center text-[#fafafa] font-ui-jw font-bold uppercase leading-tight px-5">
                  <Sparkles size={40} className="mx-auto mb-2.5" />
                  <p className="font-display-jw text-3xl xl:text-4xl tracking-wide mb-1">
                    Track • Ship
                  </p>
                  <p className="text-xs xl:text-sm tracking-widest opacity-90">
                    Clients • Deadlines • Repeat
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tilted Scrolling Marquee Bands */}
      <section className="py-6 space-y-3 overflow-hidden select-none">
        <div className="marquee-wrap bg-[#25d572] border-y-2 border-[#252122] py-2.5 -rotate-2 scale-[1.03]">
          <div className="marquee-jw font-display-jw text-2xl sm:text-3xl tracking-wide text-[#252122]">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>

        <div className="marquee-wrap bg-[#91ceef] border-y-2 border-[#252122] py-2 rotate-1 scale-[1.03]">
          <div className="marquee-jw font-display-jw text-xl sm:text-2xl tracking-wide text-[#252122]">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      </section>

      {/* Warm Section — Core Modules */}
      <section className="bg-[#f2e9e2] border-t-2 border-[#252122] rounded-t-[40px] lg:rounded-t-[72px] mt-12 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="sticker-jw bg-[#f2e144] -rotate-2 mb-4">
                Built From Scratch
              </span>
              <h2 className="font-display-jw text-[clamp(2.4rem,1.6rem+3.2vw,4.2rem)]">
                Everything Your Studio Needs
              </h2>
            </div>
            <Link to="/projects" className="btn-jw-light px-5 py-2.5">
              Explore Projects
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-jw card-jw-hover bg-[#f2e144] p-7 reveal-jw">
              <div className="w-12 h-12 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center mb-5">
                <Users size={22} />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#252122] text-[#fafafa] text-xs font-semibold uppercase mb-3">
                Clients CRM
              </span>
              <h3 className="font-display-jw text-3xl mb-2">Manage Every Client</h3>
              <p className="text-sm font-medium text-[#252122]/85 leading-relaxed">
                Store contact details, companies, and client status in one structured list with quick editing and cleanup.
              </p>
            </div>

            <div className="card-jw card-jw-hover bg-[#91ceef] p-7 reveal-jw delay-1">
              <div className="w-12 h-12 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center mb-5">
                <FolderKanban size={22} />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#252122] text-[#fafafa] text-xs font-semibold uppercase mb-3">
                Project Pipeline
              </span>
              <h3 className="font-display-jw text-3xl mb-2">Filter &amp; Sort Deadlines</h3>
              <p className="text-sm font-medium text-[#252122]/85 leading-relaxed">
                Track Pending, In Progress, and Completed work, search by title, and sort projects by earliest or latest due date.
              </p>
            </div>

            <div className="card-jw card-jw-hover bg-[#f380e7] p-7 reveal-jw delay-2">
              <div className="w-12 h-12 rounded-full bg-[#fafafa] border-2 border-[#252122] flex items-center justify-center mb-5">
                <BarChart3 size={22} />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#252122] text-[#fafafa] text-xs font-semibold uppercase mb-3">
                Live Analytics
              </span>
              <h3 className="font-display-jw text-3xl mb-2">Instant Overview</h3>
              <p className="text-sm font-medium text-[#252122]/85 leading-relaxed">
                MongoDB aggregation powers real-time project counters, recent activity, and a 7-day deadline radar.
              </p>
            </div>
          </div>

          {/* Dark Closing CTA Container */}
          <div className="mt-16 bg-[#252122] text-[#fafafa] rounded-[24px] border-2 border-[#252122] p-8 sm:p-12 relative reveal-jw delay-3">
            <span className="sticker-jw bg-[#91ceef] rotate-6 absolute -top-4 right-8 hidden sm:inline-block">
              Ready in 30 seconds
            </span>
            <h2 className="font-display-jw text-[clamp(2.2rem,1.4rem+3vw,3.8rem)] text-[#fafafa] mb-4">
              Ready To Organize Your Client Flow?
            </h2>
            <p className="text-[#fafafa]/80 max-w-xl mb-7 font-medium">
              Log in to your workspace or register a fresh account backed by secure HTTP-only JWT authentication.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to={user ? "/dashboard" : "/login"} className="btn-jw px-7 py-3.5">
                {user ? "Open Dashboard" : "Login Now"}
                <ArrowRight size={17} className="btn-arrow" />
              </Link>
              {!user && (
                <Link
                  to="/register"
                  className="btn-jw-light px-6 py-3.5"
                >
                  Register Account
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export { Home };
