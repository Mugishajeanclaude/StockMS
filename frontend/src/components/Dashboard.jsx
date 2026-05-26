import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Routes, Route, useNavigate } from 'react-router-dom';
import DashboardHome from "../pages/DashboardHome";
import User from "../pages/user";
import Items from "../pages/items";
import Stockin from "../pages/stockin";
import Stockout from "../pages/stockout";


function Dashboard() {
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const [darkMode, setDarkMode] = useState(false);
        const navigate = useNavigate();

        const NavItems = [
            { name: "Home", icon: "", path: "/dashboard" },
            { name: "Users", icon: "", path: "/dashboard/users" },
            { name: "Items", icon: "", path: "/dashboard/items" },
            { name: "Stockin", icon: "", path: "/dashboard/stockin" },
            { name: "StockOut", icon: "", path: "/dashboard/stockout" },
        ];

        const handleLogout = () => {
            navigate("/");
        }

        

    return(
        <div className={`${darkMode ? 'bg-gray-600' : 'bg-gradient-to-l from-sky-100'} h-screen flex`}>
            
            {/* Sidebar */}
            <div className={`fixed h-screen w-64 ${darkMode ? 'bg-gray-600' : 'bg-gradient-to-br from-sky-100'} shadow ${sidebarOpen ? "translate-x-0" : "-translate-x-64"}
                md:translate-x-0 md:static`}>
                <div className='flex border-b p-5 space-x-2'>
                    <h1 className={`${darkMode ? 'bg-gradient-to-bl from-gray-500 to-gray-400' : 'bg-gradient-to-bl from-blue-800 to-blue-500'} p-2 rounded w-10 h-10 text-xl font-bold text-white`}>M</h1>
                    <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-black'}`}>MJaycee</div>
                    <button className={`text-lg md:hidden ${darkMode ? 'text-white' : 'text-black'}`} onClick={() => setSidebarOpen(false)}>X</button>
                </div>
                <div>
                    {NavItems.map((item, index) => {
                        return(
                            <Link to={item.path} key={index} className={`flex p-4 gap-y-2 transition ${darkMode ? 'hover:bg-gray-500 text-white' : 'hover:bg-gray-300 text-black'}`}>
                                {item.icon}{item.name}
                            </Link>
                        )
                    })}
                </div>
                <div className={`p-3 m-4 rounded transition ${darkMode ? 'bg-gray-500 hover:bg-gray-400' : 'bg-gray-100 hover:bg-gray-200'}`}>
                    {darkMode ? (
                        <button onClick={() => setDarkMode(false)} className="text-white">☀️ Light mode</button>
                    ):(
                        <button onClick={() => setDarkMode(true)} className="text-black">🌙Dark mode</button>
                    )}
                </div>
            </div>

            {/* Main content */}
            <main className='flex-1'>
                <div className={`flex justify-between p-5 shadow ${darkMode ? 'bg-gray-600' : 'bg-white'}`}>
                     <button onClick={() => setSidebarOpen(true)} className={`md:hidden text-xl font-bold ${darkMode ? 'text-white' : 'text-black'}`}>☰</button>
                     <h1 className={`font-bold text-xl ${darkMode ? 'text-white' : 'text-black'}`}>Dashboard</h1>
                     <div className='flex gap-5'>
                        <div className={`${darkMode ? 'bg-gray-500' : 'bg-gray-300'} w-10 h-10 rounded-full`}></div>
                        <button onClick={handleLogout} className='bg-green-500 rounded p-1 hover:bg-green-400 hover:text-white transition'>Logout</button>
                     </div>
                </div>
                <div className={`${darkMode ? 'bg-gray-600' : 'bg-gray-50'}`}>
                    <Routes>
                     <Route path='/' element={<DashboardHome darkMode={darkMode} />} />
                     <Route path='users' element={<User darkMode={darkMode} />}/>
                     <Route path='items' element={<Items darkMode={darkMode} />} />
                     <Route path='stockin' element={<Stockin darkMode={darkMode} />} />
                     <Route path='stockout' element={<Stockout darkMode={darkMode} />} />
                    </Routes>
                </div>
            </main>
        </div>
    )
}
export default Dashboard;