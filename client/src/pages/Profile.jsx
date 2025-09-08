import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ProfilePage() {
  const navigate = useNavigate();

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Generic function to show backend errors
  const getErrorMessage = (err) => {
    if (err.response && err.response.data) {
      if (err.response.data.msg) return err.response.data.msg;
      if (err.response.data.error) return err.response.data.error;
    }
    return "Something went wrong. Please try again.";
  };

  //  Signup
  const handleSignup = async () => {
    setError("");
    setLoading(true);

    if (!formData.name || !formData.email || !formData.password) {
      setError("All fields are required for signup");
      setLoading(false);
      return;
    }

    try {
      // Call register API (backend already returns token + user)
      const signupRes = await axios.post(
        "http://localhost:8000/api/website/auth/register",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      const userData = { ...signupRes.data.user, token: signupRes.data.token };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));

      setFormData({ name: "", email: "", password: "" });
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  //  Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!formData.email || !formData.password) {
      setError("Email and password are required for login");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:8000/api/website/auth/login",
        { email: formData.email, password: formData.password },
        { headers: { "Content-Type": "application/json" } }
      );

      const userData = { ...response.data.user, token: response.data.token };
      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      setFormData({ name: "", email: "", password: "" });
    } catch (err) {
      console.error(err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  //  Logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        {user ? (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">My Profile</h2>
            <p className="text-gray-700 mb-2">
              <strong>Name:</strong> {user.name}
            </p>
            <p className="text-gray-700 mb-2">
              <strong>Email:</strong> {user.email}
            </p>

            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-center mb-4">
              Login / Sign Up
            </h2>

            {error && (
              <p className="text-red-500 text-sm mb-2 text-center">{error}</p>
            )}

            <form className="space-y-4" autoComplete="off" onSubmit={handleLogin}>
              <input
                type="text"
                name="name"
                placeholder="Full Name (for signup)"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="w-1/2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg"
                  disabled={loading}
                >
                  Login
                </button>

                <button
                  type="button"
                  onClick={handleSignup}
                  className="w-1/2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg"
                  disabled={loading}
                >
                  Sign Up
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;
