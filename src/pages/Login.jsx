import React from 'react';
import Button from '../components/Button';
import { Link } from 'react-router';

export default function Login() {
  return (
    <div className="flex items-center justify-center h-screen bg-linear-to-br from-black via-red-950 to-red-900">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md align-middle justify-center m-3">
            <h2 className="text-6xl font-bold mb-6 text-center text-red-500">Login</h2>
            <p className="text-center text-gray-600 text-sm mb-6">
                <span className="font-bold">Welcome back!</span> Please enter your details.
            </p>
            <form>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                        Username
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="username"
                        type="text"
                        placeholder="Username"
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="password"
                        type="password"
                        placeholder="Password"
                    />
                </div>
                <div className="flex items-center justify-center text-center">
                    <Button value="Login" onClick={() => alert('Login button clicked!')} />
                </div>
                <div className="mt-4 text-center">
                    <p className="text-gray-600 text-sm">
                        Don't have an account? <Link to="/register" className="text-red-500 hover:text-red-700"> Sign up</Link>
                    </p>
                </div>
            </form>
        </div>
    </div>
  )
}
