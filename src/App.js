import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import "./styles/App.css";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home"
import Issues from "./pages/Issues.jsx"
import HealthCare from "./pages/HealthCare"



function App() {
  return (
    <Router>
        <Header/>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/issues" element={<Issues />}/>
        <Route path="/healthcare" element={< HealthCare/>}/>
      </Routes>
      <Footer />
    
    </Router>
   
  );
}

export default App;
