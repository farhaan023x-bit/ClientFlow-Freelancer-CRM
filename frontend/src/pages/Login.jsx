import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { loginUser } from "../services/authService";
import { AuthContext } from "../context/authContext";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await loginUser({ email, password });
      setUser(data.user);
      console.log("Login successfully", data);
      navigate("/dashboard");
    } catch (error) {
      console.log(error.response?.data || error.message);
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f0ec] text-[#252122] flex flex-col">
      <header className="max-w-[1440px] w-full mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-display-jw text-3xl text-[#252122]">
          ClientFlow
        </Link>
        <Link to="/register" className="btn-jw-light px-5 py-2">
          Register
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md card-jw bg-[#fafafa] p-8 sm:p-10 relative reveal-jw">
          <span className="sticker-jw bg-[#91ceef] -rotate-3 mb-4">
            Welcome Back
          </span>

          <h1 className="font-display-jw text-4xl sm:text-5xl text-[#252122] mb-2">
            Login To ClientFlow
          </h1>
          <p className="text-sm text-[#827e7f] font-medium mb-6">
            Access your clients, projects, and upcoming deadlines.
          </p>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#f380e7]/25 border-2 border-[#252122] text-sm font-semibold text-[#252122]">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-jw"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-jw"
                required
              />
            </div>

            <button type="submit" className="btn-jw w-full py-3.5 mt-2">
              Login
              <ArrowRight size={17} className="btn-arrow" />
            </button>
          </form>

          <p className="text-sm text-center text-[#827e7f] font-medium mt-6">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-[#252122] font-bold underline">
              Create one
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;
