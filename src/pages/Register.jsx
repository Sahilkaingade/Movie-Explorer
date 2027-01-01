import React from 'react';
import { Link, useNavigate } from 'react-router';

export default function Register() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = e.target.elements;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.value, password: password.value }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message);

      alert('Account created. Please log in.');
      navigate('/login');
    } catch {
      alert('Cannot reach the server. Please try again.');
    }
  };

  const inputClass = "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-red-500";

  return (
    <div className="flex items-center justify-center h-screen bg-linear-to-br from-black via-red-950 to-red-900">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md m-3">
        <h2 className="text-6xl font-bold mb-6 text-center text-red-500">Register</h2>
        <p className="text-center text-gray-600 text-sm mb-6">
          <span className="font-bold">Welcome!</span> Please enter your details.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">Username</label>
            <input className={inputClass} id="username" type="text" placeholder="Username" required />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
            <input className={inputClass} id="password" type="password" placeholder="Password (6+ characters)" minLength={6} required />
          </div>
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded cursor-pointer">
            Register
          </button>
          <p className="mt-4 text-center text-gray-600 text-sm">
            Already have an account? <Link to="/login" className="text-red-500 hover:text-red-700">Log in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}