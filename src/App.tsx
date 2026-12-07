import "./App.css"
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
function App() {
  return (
    <>
     <Sidebar/>
     <div className="main">
     <Navbar/>
     <Dashboard/>
     </div>
    </>
  );
}
export default App;
