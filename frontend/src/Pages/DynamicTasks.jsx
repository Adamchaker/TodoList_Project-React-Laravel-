import { useState, useEffect } from 'react';
import axios from 'axios';

export const DynamicTasks = () => {
    const [tasks, setTask] = useState([]);
    const [content, setContent] = useState("");
    const [priority, setPriority] = useState("");
    const [type, setType] = useState("");
    const [completed, setCompleted] = useState(false);
    const typeOptions = ["work", "sport", "study", "health", "personal", "other"];
    const [user, setUser] = useState(null);
    useEffect(() => {

        const token = localStorage.getItem("token");
        if (!token) {
            return;
        }
        axios.get("http://127.0.0.1:8000/api/user", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => setUser(res.data))
            .catch(err => console.error(err));
    }, []);
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        if (saved) {
            setTask(saved);
        };
    }, []);
    const isValid = () => {
        return content.trim() !== "" && priority.trim() !== "" && type.trim() !== "";
    };
    const handleTypeChange = (t) => {
        if (type === t) {
            setType("");
        } else {
            setType(t);
        }
    }
    const SubmitForm = async (e) => {
        e.preventDefault();
        if (!isValid()) {
            alert("Fill The Inputs");
            return;
        }
        if (user) {
            try {
                const newTask = { content: content, priority: priority, type: type, completed: completed, user_id: user?.id };
                const token = localStorage.getItem('token');
                const res = await axios.post("http://127.0.0.1:8000/api/tasks", newTask, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                alert("The Task Added Succesfuly!");
                console.log(newTask);
                setContent("");
                setType("");
                setPriority("");
            } catch (err) {
                console.log(err);
            }
        }
        else {
            const newTask = { content: content, priority: priority, type: type, completed: completed };
            const updated = [...tasks, newTask];
            setTask(updated);
            localStorage.setItem("tasks", JSON.stringify(updated));
            setContent("");
        }
    }
    return (<div className='divGen' style={{ display: 'flex', justifyContent: 'center' }}>
        <form onSubmit={SubmitForm} style={{ width: '40%' }}>
            <div >
                <h2 style={{ textAlign: 'center', fontFamily: 'sans-serif' }} >Add Task</h2>
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }} >
                    <input type="text" value={content} style={{ width: '450px' }} onChange={(e) => setContent(e.target.value)} />
                </div>
            </div><br /><br />
            <div style={{ display: 'flex', justifyContent: 'center', borderTop: '1px solid gray', borderBottom: '1px solid gray', height: '72px' }}>
                <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '19px', fontFamily: 'sans-serif' }}><input style={{ width: '60px' }} value={"urgent"} onChange={e => setPriority(e.target.value)} type="radio" name="n" id="" />urgent</span>
                <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '19px', fontFamily: 'sans-serif' }}><input style={{ width: '60px' }} value={"important"} onChange={e => setPriority(e.target.value)} type="radio" name="n" id="" />important</span>
                <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '19px', fontFamily: 'sans-serif' }}><input style={{ width: '60px' }} value={"normal"} onChange={e => setPriority(e.target.value)} type="radio" name="n" id="" />normal</span>
                <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '19px', fontFamily: 'sans-serif' }}><input style={{ width: '60px' }} value={"low"} onChange={e => setPriority(e.target.value)} type="radio" name="n" id="" />low</span>
            </div>
            <div style={{ display: 'grid', gap: '10px 12px', gridTemplateColumns: 'repeat(3,150px)', justifyContent: 'center', alignItems: 'center', height: '130px', borderBottom: '1px solid gray' }}>
                {typeOptions.map((t, i) => {
                    return <span key={i} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '5px', fontSize: '19px', fontFamily: 'sans-serif' }}><input style={{ width: '50px', alignItems: 'center' }} value={t} checked={type === t} onChange={() => handleTypeChange(t)} type="checkbox" name="p" className="p" />{t.charAt(0).toUpperCase() + t.slice(1)}</span>
                })}
            </div><br /><br />
            <button style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto' }} type="submit">Add</button>
        </form>
        <div>
        </div>
    </div>);
}
