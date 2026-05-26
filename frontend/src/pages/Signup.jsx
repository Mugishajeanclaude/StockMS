import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function SignupPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Store Keeper');
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:3000/api/auth/signup", {
                username,
                email,
                password,
                role
            });

            alert("Account created successfully! Please login.");
            navigate("/");
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
            console.log(err);
        }
    };

    return (
        <div className='min-h-screen flex items-center justify-center shadow-xl bg-gray-50'>
            <div className='bg-white rounded-2xl shadow-lg p-8 w-full max-w-md'>
                <h1 className='text-2xl font-bold text-center mb-6 text-gray-800'>Sign Up</h1>
                <form onSubmit={handleSignup}>
                    <input 
                        type="text" 
                        className='w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400' 
                        placeholder='Username' 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)} 
                        required 
                    />
                    <input 
                        type="email" 
                        className='w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400' 
                        placeholder='Email' 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                    />
                    <input 
                        type="password" 
                        className='w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                        placeholder='Password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                    />
                    <select 
                        className='w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="Store Keeper">Store Keeper</option>
                        <option value="Admin">Admin</option>
                    </select>
                    <button 
                        type="submit"
                        className='w-full bg-gradient-to-r from-green-500 to-green-800 text-white p-3 rounded-lg font-semibold hover:opacity-90 transition mb-4'
                    >
                        Sign Up
                    </button>
                </form>
                <div className='text-center'>
                    <p className='text-gray-600'>
                        Already have an account?{' '}
                        <Link to="/" className='text-blue-500 hover:text-blue-700 font-semibold'>
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default SignupPage;
