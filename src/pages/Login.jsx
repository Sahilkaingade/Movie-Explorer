import React from 'react';
import { Link, useNavigate } from 'react-router';

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password } = e.target.elements;

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.value, password: password.value }),
      });
      const data = await res.json();
      if (!res.ok) return alert(data.message);

      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      navigate('/');
    } catch {
      alert('Cannot reach the server. Please try again.');
    }
  };

  const inputClass = "shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-red-500";

  return (
    <div className="flex items-center justify-center h-screen bg-linear-to-br from-black via-red-950 to-red-900">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md m-3">
        <h2 className="text-6xl font-bold mb-6 text-center text-red-500">Login</h2>
        <p className="text-center text-gray-600 text-sm mb-6">
          <span className="font-bold">Welcome back!</span> Please enter your details.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">Username</label>
            <input className={inputClass} id="username" type="text" placeholder="Username" required />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">Password</label>
            <input className={inputClass} id="password" type="password" placeholder="Password" required />
          </div>
          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded cursor-pointer">
            Login
          </button>
          <p className="mt-4 text-center text-gray-600 text-sm">
            Don't have an account? <Link to="/register" className="text-red-500 hover:text-red-700">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}