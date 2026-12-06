import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./components/settings.css";
import Nav from "./components/Nav/Nav";
import Home from "./pages/Home";
import Footer from "./components/Footer/Footer";

// Vite sets BASE_URL from `base` in vite.config.js ("/Cozen-Fit/").
// React Router wants it without the trailing slash.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

const App = () => {
  return (
    <BrowserRouter basename={basename}>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;
