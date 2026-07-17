import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function DoctorDashboard() {
  const { user, logout, appointments, updateStatus } = useAuth();
  // In lines ko variables ke bilkul neeche paste karein
const pendingCount = appointments.filter((appt) => appt.status === "Pending Approval").length;
const approvedCount = appointments.filter((appt) => appt.status === "Approved").length;
const rejectedCount = appointments.filter((appt) => appt.status === "Rejected").length;

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* SIDEBAR */}
      <div className="w-64 bg-green-950 text-white p-6 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold mb-2">Doctor Admin</h2>
          <p className="text-xs text-green-400 mb-8 truncate">{user?.email}</p>
          <nav className="space-y-3">
  <button className="w-full text-left py-2 px-4 bg-green-900 rounded font-semibold flex justify-between items-center">
    <span>Incoming Requests</span>
    <span className="bg-yellow-500 text-green-950 font-bold px-2 py-0.5 rounded-full text-xs">
     

    </span>
  </button>
  
  <div className="pt-4 border-t border-green-900 space-y-2 text-sm text-green-200 pl-2">
    <div className="flex justify-between items-center">
      <span>Approved Slots:</span>
      <span className="font-bold text-green-400 bg-green-900/50 px-2 py-0.5 rounded">
        {approvedCount}
      </span>
    </div>
    <div className="flex justify-between items-center">
      <span>Rejected Slots:</span>
      <span className="font-bold text-red-400 bg-red-950/50 px-2 py-0.5 rounded">
        {rejectedCount}
      </span>
    </div>
  </div>
</nav>

        </div>
        <button onClick={() => { logout(); navigate("/"); }} className="w-full bg-red-600 hover:bg-red-700 py-2 rounded font-bold transition">Sign Out</button>
      </div>

      {/* MAIN TABLE AREA */}
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Patient Appointments Control Room</h1>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 font-semibold text-sm border-b">
                <th className="p-4">Patient Email</th>
                <th className="p-4">Doctor Assigned</th>
                <th className="p-4">Desired Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-600">
              {appointments.length === 0 ? (
                <tr><td colSpan="5" className="p-8 text-center text-gray-400 font-medium">No incoming requests.</td></tr>
              ) : (
                appointments.map((appt) => (
                  <tr key={appt.id}>
                    <td className="p-4 font-medium text-gray-800">{appt.patientEmail}</td>
                    <td className="p-4">{appt.doctor}</td>
                    <td className="p-4">{appt.date}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        appt.status === "Approved" ? "bg-green-100 text-green-800" :
                        appt.status === "Rejected" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                      }`}>{appt.status}</span>
                    </td>
                    <td className="p-4 flex justify-center space-x-2">
                      <button onClick={() => updateStatus(appt.id, "Approved")} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition text-xs font-bold">Approve</button>
                      <button onClick={() => updateStatus(appt.id, "Rejected")} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition text-xs font-bold">Reject</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
