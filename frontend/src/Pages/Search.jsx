import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import iconDelete from '../Images/Icons/supprimer.png';
import iconEdit from '../Images/Icons/icons8-edit-64.png';
import iconCheck from '../Images/Icons/coche.png';
import iconRemove from '../Images/Icons/remove.png';
export const Search = () => {
    const navigate = useNavigate();
    const [word, setWord] = useState("");
    const [tasks, setTasks] = useState([]);
    const [result, setResult] = useState([]);
    const token = localStorage.getItem('token');
    const [hover, setHover] = useState(false);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:8000/api/tasks", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTasks(res.data);
                setResult(res.data);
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
            setResult(r =>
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
            setResult(t => t.filter(task => task.id !== taskId));
        } catch (err) {
            console.log(err);
        }
    };
    const handleSearch = (e) => {
        e.preventDefault();
        const filtered = tasks.filter(t =>
            t.content.toLowerCase().includes(word.toLowerCase())
        );
        setResult(filtered);
    };
    const tableResult = () => (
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
                    {result.map(task => (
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
    );
    return (
        <div>
            <form onSubmit={handleSearch} style={{ display: 'flex', justifyContent: 'center' }}>
                <input
                    type="text"
                    value={word}
                    onChange={(e) => setWord(e.target.value)}
                    style={{ border: '2px solid white' }}
                />
                <button type="submit"
                    style={{ transform: hover ? "scale(1.1)" : "scale(1)" }}
                    onMouseEnter={() => setHover(true)}
                    onMouseLeave={() => setHover(false)}
                >Search</button>
            </form>

            {tableResult()}
        </div>
    );
};

