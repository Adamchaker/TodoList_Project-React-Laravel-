import {Outlet,useNavigate} from 'react-router-dom';
import {useState,useEffect} from 'react';
import axios from 'axios';
import signupicon from "../Images/Icons/icons8-sign-up-48.png";
import loginicon from "../Images/Icons/icons8-login-50.png";
import logouticon from '../Images/Icons/icons8-logout-48.png';
import '../Styles/Layouts.css'; 
export const Layouts=()=>{
    const [user, setUser] = useState(null);
    const [hover,setHover]=useState(false);
    const navigate=useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("token");

        axios.get("http://127.0.0.1:8000/api/user", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => setUser(res.data))
            .catch(err => console.error(err));
    }, []);
    const Condition=()=>{
        if(user){
            return(<div style={{display:'flex',justifyContent:'center',gap:'40px',alignItems:'center',fontSize:'18px'}}><span onClick={()=>navigate('/')}>Add Tasks</span><span style={{fontSize:'18px'}} onClick={()=>navigate('/Tasks')}>Tasks</span><span style={{fontSize:'19px'}}>{user.name}</span><img onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}  className='logout' onClick={()=>handleLogout()} src={logouticon} style={{width:'40px',height:'40px',transform: hover ? "scale(1.1)" : "scale(1)"}} title='Logout' alt='logout'/></div>);
        }else{
            return(<>
            <span style={{display:'flex',justifyContent:'center',alignItems:'center',border:'1px solid white',padding:'6px 10px',borderRadius:'13px'}} onClick={()=>navigate('/SignUp')}><span style={{fontSize:'19px'}}>Sign Up</span><img style={{width:'25px'}} src={signupicon} /></span>
                <span style={{display:'flex',justifyContent:'center',alignItems:'center',border:'1px solid white',padding:'6px 10px',borderRadius:'13px'}} onClick={()=>navigate('/Login')}><span style={{fontSize:'19px'}}>Log in </span><img style={{width:'25px'}} src={loginicon} /></span>
            </>)
        }
    }
    const handleLogout = () => {
        localStorage.removeItem('token');
        setUser(null);
        navigate("/Login");
    };
    return(<div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <header style={{padding:'0 90px',paddingBottom:"50px"}}>
            <nav>
            <div onClick={()=>navigate('/')}>
                <span style={{fontSize:'30px'}}>Wanna</span><span style={{fontSize:'30px',backgroundColor:'rgb(0, 179, 255)',color:'rgb(32, 43, 81)',padding:'0 5px ',borderRadius:'6px'}}>Do</span>
            </div>
            <div className='links'>
                {Condition()}
                </div>
            </nav>
        </header>
        <main style={{flex:1}}>
            <Outlet/>
        </main>
        <footer style={{color:'gray',textAlign:'center'}}>
            &copy; 2025 Created By Adam Chaker
        </footer>
    </div>);
}