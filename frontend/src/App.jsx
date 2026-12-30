import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Home } from "./pages/Home";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import { AuthProvider } from "./context/authContext";
import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";
import EditProject from "./pages/EditProject";
import EditClient from "./pages/EditClient";
import Clients from "./pages/Clients";
import ProtectedRoute from "./components/ProtectedRoute";

function App(){
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}></Route>
        <Route path="/clients" element={<ProtectedRoute><Clients/></ProtectedRoute>}></Route>
        <Route path="/projects" element={<ProtectedRoute><Projects/></ProtectedRoute>}></Route>
        <Route path="/createProject" element={<ProtectedRoute><CreateProject/></ProtectedRoute>}></Route>
        <Route path="/updateProject/:id" element={<ProtectedRoute><EditProject/></ProtectedRoute>}></Route>
        <Route path="/client/updateClient/:id" element={<ProtectedRoute><EditClient/></ProtectedRoute>}></Route>
      </Routes>

    </BrowserRouter>
    </AuthProvider>
  
    
  );
};

export default App;