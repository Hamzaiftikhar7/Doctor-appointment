import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  
  // Shuru mein data browser ki memory (LocalStorage) se uthayega
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("hospital_appointments");
    return saved ? JSON.parse(saved) : [];
  });

  // Jab bhi appointments array update hoga, yeh browser memory mein save kar dega
  useEffect(() => {
    localStorage.setItem("hospital_appointments", JSON.stringify(appointments));
  }, [appointments]);

  const login = (email, role) => {
    setUser({ email, role });
  };

  const logout = () => {
    setUser(null);
  };

  const addAppointment = (appt) => {
    setAppointments([...appointments, appt]);
  };

  // Status badalne ka function (Approve/Reject)
  const updateStatus = (id, newStatus) => {
    setAppointments(
      appointments.map((appt) =>
        appt.id === id ? { ...appt, status: newStatus } : appt
      )
    );
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, appointments, addAppointment, updateStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
