import { useState } from "react";
import { loginUser } from "../services/authService";
import { useContext } from "react";
import { AuthContext } from "../context/authContext";
import { useNavigate} from "react-router-dom";

function Login(){
    const navigate=useNavigate();
    const {user,setUser}=useContext(AuthContext);
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleLogin=async (e)=>{
        e.preventDefault();

        try{
            const data=await loginUser({email,password});
            setUser({id:data.id,name:data.name,email:data.email})
            console.log("Login successfully",data);
            navigate("/dashboard");

        }
        catch(error){
            console.log(error.response?.data || error.message);
        }

    };

    return(
        <>
            <h1>CLIENT FLOW LOGIN</h1>
            <form onSubmit={handleLogin}>
                <input type="text" placeholder="Enter email" value={email} onChange={(e)=>{setEmail(e.target.value)}} />

                <br />
                <br />

                <input type="password" placeholder="Enter password" value={password} onChange={(e)=>{setPassword(e.target.value)}} />

                <br />
                <br />

                <button type="submit">Login</button>
            </form>

            <br />
            <a href="/register">Register</a>
        </>
    )
}

export default Login;