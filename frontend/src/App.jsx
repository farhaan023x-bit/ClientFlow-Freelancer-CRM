import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { Home } from "./pages/Home";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import { AuthProvider } from "./context/authContext";
import Projects from "./pages/Projects";

function App(){
  return (
    <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register" element={<Register/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}></Route>
        <Route path="/projects" element={<Projects/>}></Route>
      </Routes>

    </BrowserRouter>
    </AuthProvider>
  
    
  );
};

export default App;