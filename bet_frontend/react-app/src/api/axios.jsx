// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://127.0.0.1:8000/api", // Django backend
// });

// export const getTodayPredictions = () => api.get("/predictions/?date=today");
// export const getYesterdayPredictions = () => api.get("/predictions/?date=yesterday");
// export const getTomorrowPredictions = () => api.get("/predictions/?date=tomorrow");

// export default api;




import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api/",
    withCredentials: true, // Required for Django Session cookies
});

//  The Interceptor: Automatically attaches the CSRF token to every POST/PUT/DELETE
api.interceptors.request.use((config) => {
    const name = 'csrftoken';
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    if (cookieValue) {
        config.headers['X-CSRFToken'] = cookieValue;
    }
    return config;
}, (error) => Promise.reject(error));



// 1. Prime the CSRF cookie
export const fetchCSRF = () => api.get("csrf/");

// 2. Auth Actions
export const loginUser = (username, password) => api.post("login/", { username, password });
export const logoutUser = () => api.post("logout/");

// 3. Check Auth Status (Hits your UserGuessViewSet)
// Since UserGuessViewSet is [IsAuthenticated], it returns 200 if logged in, 403 if not.
export const checkAuth = () => api.get("user-guesses/");

// 4. Data Actions
export const getPredictionsByDate = (day) => api.get("predictions/", { params: { date: day } });

export const submitGuess = (predictionId, teamName) => {
    return api.post("user-guesses/", {
        prediction: predictionId,
        guessed_winner: teamName
    });
};

export default api;