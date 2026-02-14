import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios';
export const TaskUpdate = () => {
    const { id } = useParams();
    const navigate=useNavigate();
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
    const token = localStorage.getItem("token");
    const fetchTask = async () => {
        try {
            const res = await axios.get(`http://127.0.0.1:8000/api/tasks/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const task = res.data;
            setContent(task.content);
            setPriority(task.priority);
            setType(task.type);
            setCompleted(task.completed);

        } catch (err) {
            console.error(err);
        }
    };
    fetchTask();
}, [id]);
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
                const newTask = { content: content, priority: priority, type: type};
                const token = localStorage.getItem('token');
                const res = await axios.put(`http://127.0.0.1:8000/api/tasks/${id}`, newTask, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                navigate('/Tasks')
            } catch (err) {
                console.log(err);
            }
        }
    }
    return (<div className='divGen' style={{ display: 'flex', justifyContent: 'center' }}>
        <form onSubmit={SubmitForm} method="PUT" style={{ width: '40%' }}>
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
            <button style={{ display: 'block', marginLeft: 'auto', marginRight: 'auto' }} type="submit">Update</button>
        </form>
        <div>
        </div>
    </div>);
}