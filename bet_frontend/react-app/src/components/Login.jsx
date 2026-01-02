// import { useState } from "react";
// import { loginUser, fetchCSRF } from "../api/axios";
// import { useNavigate } from "react-router-dom";
// import "./LoginPage.css";

// const LoginPage = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       await fetchCSRF(); //  ensure CSRF cookie
//       await loginUser(username, password);
//       navigate("/predictions"); //  redirect after login
//     } catch (err) {
//       setError(
//         err.response?.data?.detail || "Login failed"
//       );
//     }
//   };

//   return (
//     <div className="login-page">
//       <h2>Login</h2>

//       {error && <p className="error">{error}</p>}

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default LoginPage;





// import { useState } from "react";
// import { loginUser } from "../api/axios";
// import { useNavigate } from "react-router-dom";

// const Login = ({ setIsLoggedIn }) => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await loginUser(username, password);
//       setIsLoggedIn(true);
//       navigate("/predictions");
//     } catch (err) {
//       setError("Invalid credentials. Please try again.");
//     }
//   };

//   return (
//     <div style={{ background: "#020617", height: "100vh", color: "white", display: "flex", justifyContent: "center", alignItems: "center" }}>
//       <form onSubmit={handleSubmit} style={{ background: "#1e293b", padding: "2rem", borderRadius: "8px", width: "300px" }}>
//         <h2>Login</h2>
//         {error && <p style={{ color: "#ef4444" }}>{error}</p>}
//         <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} style={{ width: "100%", margin: "10px 0", padding: "8px" }} required />
//         <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: "100%", margin: "10px 0", padding: "8px" }} required />
//         <button type="submit" style={{ width: "100%", padding: "10px", background: "#3b82f6", border: "none", color: "white", cursor: "pointer" }}>Login</button>
//       </form>
//     </div>
//   );
// };

// export default Login;

import { useState } from "react";
import { loginUser } from "../api/axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(username, password);
      setIsLoggedIn(true);
      navigate("/predictions");
    } catch (err) {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div style={{ 
      background: "#020617", 
      height: "100vh", 
      width: "100vw",        
      position: "fixed",     
      top: 0, 
      left: 0, 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center",
      zIndex: 9999           
    }}>
      <form onSubmit={handleSubmit} style={{ 
        background: "#1e293b", 
        padding: "2.5rem", 
        borderRadius: "12px", 
        width: "100%", 
        maxWidth: "350px",   
        boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        textAlign: "center"  
      }}>
        <h2 style={{ marginBottom: "1.5rem", fontSize: "1.8rem", color: "#efeef3ff"}}>Login User</h2>
        
        {error && <p style={{ color: "#ef4444", marginBottom: "1rem" }}>{error}</p>}
        
        <input 
          type="text" 
          placeholder="Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          style={inputStyle} 
          required 
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          style={inputStyle} 
          required 
        />
        
        <button type="submit" style={buttonStyle}>
          Login
        </button>
      </form>
    </div>
  );
};

// Reusable Styles
const inputStyle = {
  width: "100%", 
  margin: "10px 0", 
  padding: "12px", 
  background: "#0f172a", 
  border: "1px solid #334155", 
  color: "white", 
  borderRadius: "6px",
  boxSizing: "border-box" 
};

const buttonStyle = {
  width: "100%", 
  padding: "12px", 
  background: "#3b82f6", 
  border: "none", 
  color: "white", 
  cursor: "pointer", 
  fontWeight: "bold",
  borderRadius: "6px",
  marginTop: "10px"
};

export default Login;