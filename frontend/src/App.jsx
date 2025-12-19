import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [userInfo, setUserInfo] = useState({ name: "", password: "" });
  const [recipient, setRecipient] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setUserInfo({ ...userInfo, [e.target.name]: e.target.value });

  const backendURL = "http://localhost:3000";
  const handleAction = async (endpoint, alertMsg) => {
    setLoading(true);
    try {
      const res = await axios.post(`${backendURL}/${endpoint}`, userInfo);
      if (endpoint === 'reveal') setRecipient(res.data.recipient);
      else alert(alertMsg);
    } catch (err) {
      alert(err.response?.data.error || "An error occurred");
    }
    setLoading(false);
  };

  return (
      <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 text-white">
        
        <header className="text-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">🎁 Secret Santa</h1>
          <p className="text-gray-300 text-sm italic">Unique assignments. Total privacy.</p>
        </header>

        <div className="space-y-6">
          {/* Input Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Your Name</label>
              <input 
                name="name" 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                placeholder="Enter your name..."
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Secret Password</label>
              <input 
                name="password" 
                type="password" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                placeholder="••••••••"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={() => handleAction('register', 'You have joined the list!')}
              className="w-full bg-green-600 hover:bg-green-500 font-bold py-3 rounded-lg transition-colors shadow-lg shadow-green-900/20"
            >
              1. Join the Game
            </button>
            
            <button 
              onClick={() => handleAction('lock', 'Database locked! Everyone has a unique match.')}
              className="w-full bg-gray-700 hover:bg-gray-600 font-bold py-3 rounded-lg transition-colors border border-white/10"
            >
              2. Admin: Lock & Shuffle
            </button>

            <button 
              onClick={() => handleAction('reveal')}
              className="w-full bg-red-600 hover:bg-red-500 font-bold py-3 rounded-lg transition-colors shadow-lg shadow-red-900/20"
            >
              3. Reveal My Recipient
            </button>
          </div>

          {/* Result Display */}
          {recipient && (
            <div className="mt-8 p-6 bg-white/5 border border-yellow-500/50 rounded-xl text-center animate-bounce">
              <p className="text-gray-400 text-sm uppercase font-bold">You are gifting:</p>
              <h2 className="text-3xl font-black text-yellow-400 mt-1">{recipient} 🎄</h2>
            </div>
          )}
        </div>

        <footer className="mt-8 text-center text-gray-500 text-[10px] uppercase tracking-[0.2em]">
          Secure & Anonymous Logic
        </footer>
      </div>
    </div>
  );
};

export default App;
