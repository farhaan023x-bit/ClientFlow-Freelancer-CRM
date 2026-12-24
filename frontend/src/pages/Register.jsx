import { registerUser } from "../services/authService";
import { useState } from "react";

function Register(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const handleRegister=async (e)=>{
        e.preventDefault();

        try{
            const data=await registerUser({
                name,
                email,
                password
            });

            console.log("registration successfully!",data)

        }
        catch(error){
            console.log(error.response?.data || error.message);
        }
    }

    return(
    <>
        <h1>CLIENT FLOW REGISTER</h1>
        <form onSubmit={handleRegister}>
            <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)} />
            <br />
            <br />

            <input type="text" placeholder="Enter Email" value={email} onChange={(e)=>{setEmail(e.target.value)}} />
            <br />
            <br />

            <input type="password" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <br />
            <br />

            <button type="submit">Register</button>
        </form>

        <br />

        <a href="/login">Go to Login</a>
    </>
)

};

export default Register;

