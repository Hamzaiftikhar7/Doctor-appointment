import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function PatientDashboard() {
  const { user, logout, appointments, addAppointment } = useAuth();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState("Dr. Hamza (Heart Specialist)");
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");

  // Sirf is current logged-in patient ki appointments filter karne ke liye
  const myAppts = appointments.filter((appt) => appt.patientEmail === user?.email);

  const handleBook = (e) => {
    e.preventDefault();
    if (!date || !reason) return alert("Please fill all fields!");

    const newAppt = {
      id: Date.now(),
      patientEmail: user?.email || "patient@test.com",
      doctor,
      date,
      reason,
      status: "Pending Approval" // Shuru mein automatic Pending hoga
    };

    addAppointment(newAppt);
    alert("Appointment Request Sent!");
    setDate("");
    setReason("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* SIDEBAR */}
      <div className="w-64 bg-blue-900 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-2">Patient Portal</h2>
          <p className="text-xs text-blue-300 mb-8 truncate">{user?.email}</p>
          <nav className="space-y-4">
            <button className="w-full text-left py-2 px-4 bg-blue-800 rounded font-semibold">Book Slot</button>
          </nav>
        </div>
        <button onClick={() => { logout(); navigate("/"); }} className="w-full bg-red-600 hover:bg-red-700 py-2 rounded font-bold transition">Logout</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT: Booking Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Book an Appointment</h1>
          <form onSubmit={handleBook} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Select Doctor</label>
              <select value={doctor} onChange={(e) => setDoctor(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="Dr. Hamza (Heart Specialist)">Dr. Hamza (Heart Specialist)</option>
                <option value="Dr. Ali (General Physician)">Dr. Ali (General Physician)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Appointment Date</label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">Reason</label>
              <textarea value={reason} onChange={(e) => setReason(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" rows="3" placeholder="Describe symptoms..."></textarea>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg transition">Confirm Slot</button>
          </form>
        </div>

        {/* RIGHT: Live Status Tracker List */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">My Request Status</h2>
          {myAppts.length === 0 ? (
            <p className="text-gray-400">No appointments requested yet.</p>
          ) : (
            <div className="space-y-3">
              {myAppts.map((appt) => (
                <div key={appt.id} className="p-4 border rounded-lg flex justify-between items-center bg-gray-50">
                  <div>
                    <p className="font-semibold text-gray-700">{appt.doctor}</p>
                    <p className="text-xs text-gray-500">Date: {appt.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    appt.status === "Approved" ? "bg-green-100 text-green-800" :
                    appt.status === "Rejected" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                  }`}>{appt.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
