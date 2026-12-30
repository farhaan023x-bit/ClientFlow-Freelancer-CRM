import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await registerUser({
        name,
        email,
        password,
      });

      console.log("registration successfully!", data);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (error) {
      console.log(error.response?.data || error.message);
      setError(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f0ec] text-[#252122] flex flex-col">
      <header className="max-w-[1440px] w-full mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="font-display-jw text-3xl text-[#252122]">
          ClientFlow
        </Link>
        <Link to="/login" className="btn-jw-light px-5 py-2">
          Login
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md card-jw bg-[#fafafa] p-8 sm:p-10 relative reveal-jw">
          <span className="sticker-jw bg-[#25d572] -rotate-2 mb-4">
            Free Account
          </span>

          <h1 className="font-display-jw text-4xl sm:text-5xl text-[#252122] mb-2">
            Join ClientFlow
          </h1>
          <p className="text-sm text-[#827e7f] font-medium mb-6">
            Start organizing your clients and projects in seconds.
          </p>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#f380e7]/25 border-2 border-[#252122] text-sm font-semibold text-[#252122]">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-jw"
                required
              />
            </div>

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
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-jw"
                required
              />
            </div>

            <button type="submit" className="btn-jw w-full py-3.5 mt-2">
              Register
              <ArrowRight size={17} className="btn-arrow" />
            </button>
          </form>

          <p className="text-sm text-center text-[#827e7f] font-medium mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-[#252122] font-bold underline">
              Go to Login
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Register;
