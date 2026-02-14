import { useState, useEffect } from 'react';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import { useNavigate } from 'react-router-dom';

import iconRemove from '../Images/Icons/remove.png';
import iconEdit from '../Images/Icons/icons8-edit-64.png';
import iconCheck from '../Images/Icons/coche.png';
import iconDelete from '../Images/Icons/supprimer.png';
import iconSearch from '../Images/Icons/search.png';
import iconFiltre from '../Images/Icons/filtre.png';

export const Tasks = () => {
    const [tasks, setTask] = useState([]);
    const navigate = useNavigate();

    const handleDone = async (taskId, completedValue) => {
        const token = localStorage.getItem('token');
        try {
            await axios.put(
                `http://127.0.0.1:8000/api/tasks/Done/${taskId}`,
                { completed: !completedValue },
                {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                }
            );

            setTask(tasks =>
                tasks.map(t =>
                    t.id === taskId ? { ...t, completed: !completedValue } : t
                )
            );
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        console.log("Tasks updated:", tasks);
    }, [tasks]);

    useEffect(() => {
        const token = localStorage.getItem('token');

        const dataFetch = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:8000/api/tasks", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTask(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        dataFetch();
    }, []);

    const Destroy = async taskId => {
        if (confirm("Are You Sure To Delete")) {
            const token = localStorage.getItem('token');
            try {
                await axios.delete(
                    `http://127.0.0.1:8000/api/tasks/${taskId}`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                        withCredentials: true
                    }
                );
                setTask(oldTask =>
                    oldTask.filter(task => task.id !== taskId)
                );
            } catch (err) {
                console.log(err);
            }
        }
    };

    const Condition = () => {
        if (tasks.length > 0) {
            return (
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
                            <td
                                colSpan={2}
                                style={{
                                    padding: '10px',
                                    border: '1px solid white',
                                    textAlign: 'center'
                                }}
                            >
                                <span
                                    onClick={() => navigate('/Search')}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '10px'
                                    }}
                                >
                                    <span>Search</span>
                                    <img
                                        src={iconSearch}
                                        style={{ width: '20px', height: '20px' }}
                                        alt="search"
                                    />
                                </span>
                            </td>

                            <td
                                colSpan={2}
                                style={{
                                    padding: '10px',
                                    border: '1px solid white',
                                    textAlign: 'center'
                                }}
                            >
                                <span
                                    onClick={() => navigate('/Filter')}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'center',
                                        gap: '10px'
                                    }}
                                >
                                    <span>Filter</span>
                                    <img
                                        src={iconFiltre}
                                        style={{ width: '20px', height: '20px' }}
                                        alt="filtre"
                                    />
                                </span>
                            </td>
                        </tr>

                        <tr>
                            <th style={{ padding: '10px', border: '1px solid white' }}>My Tasks</th>
                            <th style={{ padding: '10px', border: '1px solid white' }}>Done</th>
                            <th style={{ padding: '10px', border: '1px solid white' }}>Update</th>
                            <th style={{ padding: '10px', border: '1px solid white' }}>Delete</th>
                        </tr>
                    </thead>

                    {tasks.map(task => (
                        <tbody key={task.id}>
                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                {task.content}
                            </td>

                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <span onClick={() => handleDone(task.id, task.completed)}>
                                    {task.completed ? (
                                        <img
                                            src={iconCheck}
                                            alt="check"
                                            style={{
                                                width: '30px',
                                                height: '30px',
                                                borderRadius: '50%'
                                            }}
                                        />
                                    ) : (
                                        <img
                                            src={iconRemove}
                                            alt="x"
                                            style={{
                                                width: '30px',
                                                height: '30px',
                                                borderRadius: '50%'
                                            }}
                                        />
                                    )}
                                </span>
                            </td>

                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <img
                                    src={iconEdit}
                                    alt="edit"
                                    style={{ width: '30px', height: '30px' }}
                                    onClick={() =>
                                        navigate(`/Tasks/Update/${task.id}`)
                                    }
                                />
                            </td>

                            <td style={{ padding: '10px', border: '1px solid white' }}>
                                <img
                                    src={iconDelete}
                                    alt="delete"
                                    style={{ width: '30px', height: '30px' }}
                                    onClick={() => Destroy(task.id)}
                                />
                            </td>
                        </tbody>
                    ))}
                </Table>
            );
        } else {
            return (
                <p style={{ fontSize: '21px' }}>
                    Have No Tasks yet,{' '}
                    <span
                        style={{
                            textDecoration: 'underline',
                            textDecorationColor: 'red'
                        }}
                        onClick={() => navigate('/')}
                    >
                        Go to Add some tasks?
                    </span>
                </p>
            );
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
            {Condition()}
        </div>
    );
};
