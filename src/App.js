import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Login from "./pages/login";


function App() {
  return (
    <Router>
      <Routes>
        {/* Path "/" renders the Login page first */}
        <Route path="/" element={<Login />} />
        
        {/* Path "/home" renders the Home page */}
        <Route path="/home" element={<Home />} />
        
        
      </Routes>
    </Router>
  );
}

export default App;