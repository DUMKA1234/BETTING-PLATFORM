// import { useEffect, useState } from "react";
// import {
//   getTodayPredictions,
//   getYesterdayPredictions,
//   getTomorrowPredictions,
// } from "../api/axios";
// import "./PredictionPage.css";

// const PredictionPage = () => {
//   const [predictions, setPredictions] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchPredictions = async (type = "today") => {
//     setLoading(true);
//     try {
//       let res;
//       if (type === "yesterday") res = await getYesterdayPredictions();
//       else if (type === "tomorrow") res = await getTomorrowPredictions();
//       else res = await getTodayPredictions();

//       setPredictions(res.data);
//     } catch (err) {
//       console.error("Error fetching predictions:", err);
//       setPredictions([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPredictions();
//   }, []);

//   return (
//     <div className="prediction-container">
//       <h2>Predictions for  Betting Games</h2>

//       <div className="prediction-buttons">
//         <button onClick={() => fetchPredictions("yesterday")}>Yesterday</button>
//         <button onClick={() => fetchPredictions("today")}>Today</button>
//         <button onClick={() => fetchPredictions("tomorrow")}>Tomorrow</button>
//       </div>

//       {loading && <p>Loading...</p>}
//       {!loading && predictions.length === 0 && <p>No predictions available.</p>}

//       {!loading &&
//         predictions.map((p) => (
//           <div key={p.id} className="prediction-card">
//             <p><b>Date:</b> {p.match_date}</p>
//             <p>
//               <span className="team home-team">{p.home_team}</span> vs{" "}
//               <span className="team away-team">{p.away_team}</span>
//             </p>
//             <p>
//               Winner: <span className="winner">{p.predicted_winner}</span>
//             </p>
//             <p
//               className={`probability ${
//                 p.win_probability >= 0.7
//                   ? "prob-high"
//                   : p.win_probability >= 0.4
//                   ? "prob-medium"
//                   : "prob-low"
//               }`}
//             >
//               Probability: {p.win_probability}
//             </p>
//           </div>
//         ))}
//     </div>
//   );
// };

// export default PredictionPage;




import { useState, useEffect } from "react";
import { getPredictionsByDate, submitGuess, checkAuth } from "../api/axios";
import { Link } from "react-router-dom";
import "./PredictionPage.css"; 

const PredictionPage = () => {
  // --- STATE ---
  const [matches, setMatches] = useState([]);      
  const [userGuesses, setUserGuesses] = useState([]); 
  const [tab, setTab] = useState("today");         
  const [loading, setLoading] = useState(false);   

  // --- LOGIC: Fetching data from Backend ---
  const fetchData = async () => {
    setLoading(true);
    try {
      // Get matches for the current tab (e.g., Tomorrow)
      const matchRes = await getPredictionsByDate(tab);
      // Get history of what this user has already guessed
      const guessRes = await checkAuth(); 
      
      setMatches(matchRes.data);
      setUserGuesses(guessRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [tab]);

  // --- LOGIC: Submitting the selection ---
  const handleGuessSubmission = async (matchId, selectedTeam) => {
    try {
      // POST to /api/user-guesses/
      await submitGuess(matchId, selectedTeam);
      alert(`Selection Saved: ${selectedTeam}`);
      fetchData(); // Refresh UI to lock buttons
    } catch (err) {
      alert(err.response?.data?.detail || "Error submitting selection.");
    }
  };

  return (
    <div className="page-wrapper">
      
      <div className="central-column">
        
        
        <header className="header-row">
          <h2 className="board-title">KELECHI PREDICTIONS BOARD</h2>
          <Link to="/logout" className="logout-link">LOGOUT</Link>
        </header>

        {/* TABS: Filter between Yesterday, Today, Tomorrow */}
        <div className="tabs-container">
          {["yesterday", "today", "tomorrow"].map((t) => (
            <button 
              key={t} 
              onClick={() => setTab(t)}
              className={`tab-button ${tab === t ? "active" : ""}`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="status-text">Syncing Board...</p>
        ) : (
          <div className="match-list">
            {matches.map((match) => {
             
              const existingGuess = userGuesses.find(g => g.prediction === match.id);

              return (
                <div key={match.id} className="match-card">
                  <div className="card-header">
                    <span className="match-id">ID: {match.id}</span>
                    <span className="match-date">{match.match_date}</span>
                  </div>
                  
                  <h3 className="teams-display">
                    {match.home_team} <span className="vs-text">vs</span> {match.away_team}
                  </h3>

                  <div className="action-area">
                    {existingGuess ? (
                      /* LOCKED STATE: Displayed if guess exists in backend */
                      <div className="locked-badge">
                        <small>WINNER PICK</small>
                        <div>{existingGuess.guessed_winner}</div>
                      </div>
                    ) : (
                      /* SELECTION STATE: Home, Draw, or Away choices */
                      <div className="selection-buttons">
                        <button onClick={() => handleGuessSubmission(match.id, match.home_team)}>
                          {match.home_team}
                        </button>
                        <button onClick={() => handleGuessSubmission(match.id, "Draw")}>
                          Draw
                        </button>
                        <button onClick={() => handleGuessSubmission(match.id, match.away_team)}>
                          {match.away_team}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionPage;