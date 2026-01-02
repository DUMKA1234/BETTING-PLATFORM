// import PredictionPage from "./components/predictionpage";

// function App() {
//   return (
//     <div>
//       <PredictionPage />
//     </div>
//   );
// }

// export default App;



import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { checkAuth, fetchCSRF } from "./api/axios";

// Import your components
import Login from "./components/Login";
import PredictionPage from "./components/PredictionPage";
import Logout from "./components/Logout";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initApp = async () => {
      try {
        // First, ensure we have a CSRF cookie from Django
        await fetchCSRF();
        
        // Second, check if the browser already has an active session cookie
        const response = await checkAuth();
        
        // If the request succeeds (200 OK), the user is logged in
        setIsLoggedIn(response.status === 200);
      } catch (err) {
        // If 403 or network error, they are not logged in
        setIsLoggedIn(false);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  if (loading) {
    return (
      <div style={{ background: "#020617", height: "100vh", color: "white", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <h2>Initialising Application...</h2>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Root redirect to Login */}
        <Route path="/" element={<Navigate to="/Login" replace />} />

        {/* 2. Login Route (Case sensitive L) */}
        <Route 
          path="/Login" 
          element={isLoggedIn ? <Navigate to="/predictions" replace /> : <Login setIsLoggedIn={setIsLoggedIn} />} 
        />

        {/* 3. Protected Predictions Route */}
        <Route 
          path="/predictions" 
          element={isLoggedIn ? <PredictionPage /> : <Navigate to="/Login" replace />} 
        />

        {/* 4. Logout Route */}
        <Route 
          path="/logout" 
          element={<Logout setIsLoggedIn={setIsLoggedIn} />} 
        />

        {/* 5. Catch-all fallback */}
        <Route path="*" element={<Navigate to="/Login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;