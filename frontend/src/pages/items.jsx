import {useState, useEffect} from 'react';
import axios from 'axios';

function Items(){
        const [items, setItems] = useState([]);
        const [itemName, setItemName] = useState('');
        const [unit, setUnit] = useState('');
        const [category, setCategory] = useState('');
        const [description, setDescription] = useState('');
        const [editingId, setEditingId] = useState(null);


        const fetchItems = async () => {
            try{
                const response = await axios.get('http://localhost:3000/api/items');
                setItems(response.data);
            }
            catch(err){
                console.error(err);
            }
        }
        useEffect(() => {
            fetchItems();
        },[]);

        const handleDelete = async (id) => {
            await axios.delete(`http://localhost:3000/api/items/${id}`);
            setItems(items.filter(item => item._id !== id));
        }

        const handleEdit = (item) => {
            setEditingId(item._id);
            setItemName(item.itemName);
            setCategory(item.category);
            setUnit(item.unit);
            setDescription(item.description);
        }

        const handleSubmit = async () => {
            try{
                if(editingId){
                    await axios.put(`http://localhost:3000/api/items/${editingId}`, {itemName, category, unit, description});
                }
                else{
                    await axios.post('http://localhost:3000/api/items', {itemName, category, unit, description})
                }

                fetchItems();
                setEditingId(null);
                setItemName('');
                setCategory('');
                setUnit('');
                setDescription('');
            }
            catch(err){
                console.log(err);
            }
        }

        

    return(
        <>
            <div>
                <h2 className='text-center font-bold text-xl mt-5'>{editingId? "Update Item":"Add Item"}</h2>
                <form action="" className='bg-white m-5 rounded p-3 shadow'>
                    <div className='grid grid-cols-2 gap-x-5 p-3 items-center space-y-3'>
                        <div>
                            <label htmlFor="">Item Name:</label>
                            <input type="text" name="" className='border-2 rounded p-1 w-full outline-none px-2'
                            onChange={(e) => setItemName(e.target.value)} value={itemName} /><p></p>
                        </div>
                        <div>
                            <label htmlFor="">Category:</label>
                            <select name="" className='border-2 w-full rounded p-1' 
                            onChange={(e) => {setCategory(e.target.value)}}
                            value={category}>
                                <option value="" disabled selected>Choose category</option>
                                <option value="ICT devices">ICT device</option>
                                <option value="Kitchen Equipments">Kitchen Equipments</option>
                                <option value="Cleaner Equipments">Cleaner Equipments</option>
                            </select><p></p>
                        </div>
                        <div>
                            <label htmlFor="">Unit:</label>
                            <select name="" className='border-2 w-full rounded p-1' 
                            onChange={(e) => {setUnit(e.target.value)}}
                            value={unit}>
                                <option value="" disabled selected>Choose Unit</option>
                                <option value="Pieces">Pieces</option>
                                <option value="Equipments">Meters</option>
                                <option value="Kilograms">Kilograms</option>
                                <option value="Packs">Packs</option>
                                <option value="Litres">Litres</option>
                            </select><p></p>
                        </div>
                        <div>
                            <label htmlFor="">Description:</label>
                            <input type="descr" name="" className='border-2 rounded p-1 w-full outline-none px-2'
                            onChange={(e) => setDescription(e.target.value)} value={description} /><p></p>
                        </div>
                    </div>
                    <div className='text-center mt-5'>
                        <button className='bg-blue-500 p-3 rounded hover:bg-blue-400 hover:text-white px-20'
                        onClick={handleSubmit}>{editingId? "Update Item" : "Add Item"}</button>
                    </div>
                </form>
            </div>
            <div>
                <h1 className='text-center font-bold text-xl mt-20'>Current Items</h1>
                <div className='bg-white m-5 rounded p-4 shadow-md max-h-96 overflow-y-auto'>
                    <div className='grid grid-cols-6 border-b bg-gray-200 rounded mt-5 sticky top-0 z-10'>
                        <p className='text-xl font-bold p-4'>Name</p>
                        <p className='text-xl font-bold p-4'>Category</p>
                        <p className='text-xl font-bold p-4'>Unit</p>
                        <p className='text-xl font-bold p-4'>Quantity</p>
                        <p className='text-xl font-bold p-4'>Description</p>
                        <p className='text-xl font-bold p-4'>Action</p>
                    </div>
                    {items.map(item => {
                        return(
                            <div className='grid grid-cols-6 bg-white m-5 rounded p-4 shadow-sm'>
                                <p>{item.itemName}</p>   
                                <p>{item.category}</p>   
                                <p>{item.unit}</p>  
                                <p>{item.quantity}</p>
                                <p>{item.description}</p>  
                                <p className='flex flex-rows justify-end mx-10 space-x-10'>
                                    <button onClick={() => handleEdit(item)}>✏️</button>
                                    <button onClick={() => handleDelete(item._id)}>🗑️</button>
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}
export default Items;