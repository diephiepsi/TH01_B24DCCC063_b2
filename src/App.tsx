import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import WeatherApp from "./components/WeatherApp";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import NewsApp from "./components/NewsApp";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Bài 1 </Link> |{" "}
        <Link to="/students">Bài 2</Link> |{" "}
        <Link to="/news">Bài 3 </Link>
      </nav>

      <Routes>
        <Route path="/" element={<WeatherApp />} />
        <Route path="/students" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetail />} />
        <Route path="/news" element={<NewsApp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
