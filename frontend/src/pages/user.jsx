import {useState, useEffect} from 'react';
import axios from 'axios';

function User() {
    const [users, setUsers] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [name, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('');

    const fetch = async () => {
        const users = await axios.get('http://localhost:3000/api/users');
        setUsers(users.data);
    }
    useEffect(() => {
        fetch();
    },[])


    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:3000/api/users/${id}`);
        setUsers(users.filter(user => user._id !== id))
    }

    const handleEdit = (user) => {
        
        setEditingId(user._id)
        setUsername(user.username);
        setEmail(user.email);
        setPassword(user.password);
        setRole(user.role);
    }

    const handleSubmit = async () => {
        try{
            if(editingId){
                await axios.put(`http://localhost:3000/api/users/${editingId}`, {username: name, email, password, role});
            }
            else{
                await axios.post(`http://localhost:3000/api/users`, {username: name, email, password, role});
            }
            
            fetch();
            setEditingId(null);
            setUsername('');
            setEmail('');
            setPassword('');
            setRole('');
        }
        catch(err){
            console.error(err);
        }
    }
    return(
        <>
            <div>
                <form onSubmit={handleSubmit} className='m-5 rounded p-4 shadow'>
                    <h2 className='text-center font-bold text-lg'>{editingId ? "Update User" : "Add User"}</h2>
                    <div className='flex'>
                        <div>
                            <label htmlFor="" className='text-lg'>Username:</label>
                        </div>
                        <div>
                            <input className='p-1 border-gray border-2 rounded px-3 m-2 outline-none' type="text" value={name} onChange={(e) => setUsername(e.target.value)} /><p></p>
                        </div>
                    </div>
                    <div className='flex'>
                        <div>
                            <label htmlFor="" className='text-lg'>Email:</label>
                        </div>
                        <div>
                            <input className='p-1 border-gray border-2 rounded px-3 m-2 outline-none' type="email" value={email} onChange={(e) => setEmail(e.target.value)} /><p></p>
                        </div>
                    </div>
                    <div className='flex'>
                        <div>
                            <label htmlFor="" className='text-lg'>Password:</label>
                        </div>
                        <div>
                            <input className='p-1 border-gray border-2 rounded px-3 m-2 outline-none' type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><p></p>
                        </div>
                    </div>
                    <div className='flex'>
                        <div>
                            <label htmlFor="" className='text-lg'>Role:</label>
                        </div>
                        <div>
                            <input className='p-1 border-gray border-2 rounded px-3 m-2 outline-none' type="text" value={role} onChange={(e) => setRole(e.target.value)} /><p></p>
                        </div>
                    </div>
                    <div>
                        <button type='submit' className='bg-blue-500 hover:bg-blue-400 hover:text-white p-2 rounded transition'>{editingId? "Update User":"Add User"}</button>
                    </div>
                </form>
            </div>
            <div className='bg-white shadow-md rounded mx-5 mt-5 p-3 max-h-96 overflow-y-auto'>
                <h1 className='font-bold text-xl text-center'>Users</h1>
                <div className='grid grid-cols-4 border-b bg-gray-200 rounded mt-5 sticky top-0 z-10'>
                <p className='font-bold p-4'>Name</p>
                <p className='font-bold p-4'>Email</p>
                <p className='font-bold p-4'>Role</p>
                </div>
                    {users.map(user => {
                        return(
                            <>
                            <div key={user._id} className=' grid grid-cols-4'>
                               <div className='mt-5 p-5 bg-gray-100 rounded'>{user.username}</div>
                                <div className='mt-5 p-5 bg-gray-100 rounded'>{user.email}</div>
                                <div className='mt-5 p-5 bg-gray-100 rounded'>{user.role}</div>
                                <div className='mt-5 p-5 bg-gray-100 rounded flex justify-end gap-10'>
                                    <button onClick={() => handleEdit(user)}>✏️</button>
                                    <button onClick={() => handleDelete(user._id)}>🗑️</button>
                                </div>
                            </div>
                            </>
                        )
                    })}
            </div>
        </>
    )
}
export default User;