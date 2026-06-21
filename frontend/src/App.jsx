import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";

const App = () => (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="*" element={<Home />} />
    </Routes>
  </BrowserRouter>
);

export default App;
