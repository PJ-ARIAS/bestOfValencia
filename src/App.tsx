import "./App.css";
import Carousel from "./components/carousel";
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Carousel />
    </div>
  );
}

export default App;
