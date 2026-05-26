import React, {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import axios from 'axios';

function LoginPage(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
  try {
    const res = await axios.post("http://localhost:3000/api/auth/login", {
      username,
      password
    });

    // save token
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    navigate("/dashboard");

  } catch (err) {
    alert(err.response?.data?.message || "Login failed");
    console.log(err);
  }
};

    return(
        <div className='min-h-screen flex items-center justify-center shadow-xl bg-gray-50'>
            <div className='bg-white rounded-2xl shadow-lg p-8 w-full max-w-md'>
                <h1 className='text-2xl font-bold text-center mb-6  text-gray-800'>Login</h1>
                <input type="text" 
                className='w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400' 
                placeholder='Username' 
                value={username}
                onChange={(e) => setUsername(e.target.value)} required />
                <input type="password"
                className='w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400'
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)} required />
                <button onClick={handleLogin}
                className='w-full bg-gradient-to-r from-blue-500 to-blue-800 text-white p-3 rounded-lg font-semibold hover:opacity-90 transition mb-4'>Login</button>
                <div className='text-center'>
                    <p className='text-gray-600'>
                        Don't have an account?{' '}
                        <Link to="/signup" className='text-green-500 hover:text-green-700 font-semibold'>
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
export default LoginPage;