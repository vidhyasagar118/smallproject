import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Likepage from "./Likepage";
import Lottery from "./Lottery";
import TodoList from "./TodoList";
import CardPage from "./CardPage";
import LudoPage from "./LudoPage";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Lottery" element={<Lottery />} />
        <Route path="/TodoList" element={<TodoList />} />
        <Route path="/Ludobtns" element={<LudoPage />} />

        <Route path="/Card" element={<CardPage />} />

        <Route path="/Likebtn" element={<Likepage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
