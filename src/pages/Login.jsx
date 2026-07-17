import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("patient"); // Default login role patient set hai
  const { login } = useAuth();
  const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email) return alert("Please enter your email");
    
//     login(email, role); // Global context state update hogi

//     // Role verification check karke direct correct screen par bhejna
//     if (role === "doctor") {
//       navigate("/doctor-dashboard");
//     } else {
//       navigate("/patient-dashboard");
//     }
//   };
const handleSubmit = (e) => {
  e.preventDefault();
  if (!email) return alert("Please enter email");

  // SECURITY GUARD: Agar user ne Doctor select kiya hai, to email bhi exact honi chahiye
  if (role === "doctor" && email !== "doctor@test.com") {
    alert("Security Alert: Access Denied! Invalid Doctor Credentials.");
    return; // Code ko agay chalne se rok dega
  }

  login(email, role);

  if (role === "doctor") {
    navigate("/doctor-dashboard");
  } else {
    navigate("/patient-dashboard");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Healthcare Portal Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Select Your Role</label>
            <select 
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="patient">Patient Portal</option>
              <option value="doctor">Doctor Portal (Admin)</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition duration-200">
            Sign In Securely
          </button>
        </form>
      </div>
    </div>
  );
}
