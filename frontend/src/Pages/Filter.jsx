import { useEffect,useState } from "react";
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import iconDelete from '../Images/Icons/supprimer.png';
import iconEdit from '../Images/Icons/icons8-edit-64.png';
import iconCheck from '../Images/Icons/coche.png';
import iconRemove from '../Images/Icons/remove.png';
import { useNavigate } from "react-router-dom";
export const Filter=()=>{
    const navigate=useNavigate();
    const token = localStorage.getItem('token');
    const [tasks,setTasks] = useState([]);
    const [filtered, setFiltered] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:8000/api/tasks", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTasks(res.data);
                setFiltered(res.data);
            } catch (err) {
                console.log(err);
            }
        };
        fetchData();
    }, []);
    const handleDone = async (taskId, completed) => {
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/tasks/Done/${taskId}`,
                { completed: !completed },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setFiltered(r =>
                r.map(t => t.id === taskId ? { ...t, completed: !completed } : t)
            );
        } catch (err) {
            console.log(err);
        }
    };
    const destroy = async (taskId) => {
        if (!confirm("Are You Sure To Delete?")) return;
        try {
            await axios.delete(
                `http://127.0.0.1:8000/api/tasks/${taskId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setTasks(t => t.filter(task => task.id !== taskId));
            setFiltered(t => t.filter(task => task.id !== taskId));
        } catch (err) {
            console.log(err);
        }
    };
    const handleFilter=(prio)=>{
        const r=tasks.filter(ts=>ts.priority===prio);
        setFiltered(r);
    }
    return(
        <div>
            <div style={{display:'flex',justifyContent:'center',gap:'15px'}}>
            <button  onClick={()=>handleFilter("urgent")}>Urgent</button>
            <button  onClick={()=>handleFilter("important")}>Important</button>
            <button  onClick={()=>handleFilter("normal")} >Normal</button>
            <button  onClick={()=>handleFilter("low")} >Low</button>
            </div>
            <div>
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
            <Table
                responsive="sm"
                bordered
                style={{
                    backgroundColor: 'rgb(32, 43, 81)',
                    color: 'white',
                    width: '500px'
                }}
            >
                <thead>
                    <tr>
                        <th style={{ padding: '10px', border: '1px solid white' }}>My Tasks</th>
                        <th style={{ padding: '10px', border: '1px solid white' }}>Done</th>
                        <th style={{ padding: '10px', border: '1px solid white' }}>Update</th>
                        <th style={{ padding: '10px', border: '1px solid white' }}>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered.map(task => (
                        <tr key={task.id}>
                            <td style={{ padding: '10px', border: '1px solid white' }}>{task.content}</td>
                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <span onClick={() => handleDone(task.id, task.completed)}>
                                    {task.completed ? (
                                        <img src={iconCheck} style={{ width: 30, height: 30 }} />
                                    ) : (
                                        <img src={iconRemove} style={{ width: 30, height: 30 }} />
                                    )}
                                </span>
                            </td>
                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <img
                                    src={iconEdit}
                                    style={{ width: 30, height: 30 }}
                                    onClick={() => navigate(`/Tasks/Update/${task.id}`)}
                                />
                            </td>
                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <img
                                    src={iconDelete}
                                    style={{ width: 30, height: 30 }}
                                    onClick={() => destroy(task.id)}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
            </div>
        </div>
    );

}