import { Link } from "react-router-dom";

function Home(){
    return(
        <>
            <h1>WELCOME TO CLIENT FLOW!!</h1>

            <p>Manage your clients,projects and deadlines all in one place.</p>

            <Link to="/register">Register</Link>
            <br /><br />
            <Link to="/login">Login</Link>
            <br /><br />
            <Link to="/dashboard">Dashboard</Link>
            <br></br>
            <Link to="/projects">Projects</Link>
            <br /><br />
            <Link to="/createProject"><button>Create New Project</button></Link>
        </>
    )
}

export {Home};