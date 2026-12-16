import { useState } from "react";
import {initialTasks} from "./data/initialTasks"
import "./App.css"
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import NotFound from "./pages/NotFound";
import { Routes, Route } from "react-router-dom";

function App() {
  const [tasks] = useState(initialTasks)
  return (
    <>
     <Sidebar/>
     <div className="main">
     <Navbar/>
     <Routes>
      <Route path="/" element={<Dashboard tasks={tasks}/>}/>
      <Route path="/tasks" element={<Tasks tasks={tasks}/>}/>
      <Route path="*" element={<NotFound/>}/>
     </Routes>
     
     </div>
    </>
  );
}
export default App;
